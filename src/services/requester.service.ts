import IRequesterService from "interfaces/requester.service";
import Endpoint from "models/requester/endpoint";
import RequestResponse   from "models/requester/response";
import { ipcRenderer } from 'electron'
import IpcEvent from "constants/ipc-events";
import { AuthorizationEnum } from "models/requester/authorization";
import Variable from "models/requester/variable";

class RequesterService implements IRequesterService {

    async performRequest(endpoint: Endpoint, variables: Variable[]): Promise<RequestResponse> {
        let { url } = endpoint;
        let { bearer, username, password } = endpoint.authorization ?? {}
        const headers = endpoint.headers
            ?.filter(({key, value}) => key && value)
            ?.map(x => ({key: x.key, value: x.value}))


        //Replace Variables
        variables.forEach((variable) => {
            //Url
            url = this.replaceVariable(url, variable);

            //Authorization
            if (endpoint.authorization){
                bearer = this.replaceVariable(bearer, variable)
                username = this.replaceVariable(username, variable)
                password = this.replaceVariable(password, variable)
            }

            //Headers
            headers.forEach(x => {
                x.key = this.replaceVariable(x.key, variable)
                x.value = this.replaceVariable(x.value, variable)
            })
        })


        //Headers
        const requestHeaders = Object.assign({}, ...headers
            .filter(({ key }) => key?.trim())
            .map(({ key, value }) => ({ [key]: value }))) as { [key: string]: string };
            

        //Authorization
        switch (endpoint.authorization?.type) {
            case AuthorizationEnum.BasicAuth:
                requestHeaders["Authorization"] = `Basic ${btoa(`${username}:${password}`)}`
                break;
            case AuthorizationEnum.Jwt:
                requestHeaders["Authorization"] = `Bearer ${bearer}`;
                break;
        }

        const result = await ipcRenderer.invoke(IpcEvent.Fetch,
            [{ url, request: { method: endpoint.method, headers: requestHeaders, body: endpoint.body} }]
        )

        return result;
    }

    private replaceVariable = (value: string, variable: Variable) => {
        if (!value) return value;
        if (!variable.name || !variable.value) return value;

        return value.replace(new RegExp(`{{${variable.name}}}`, "g"), variable.value);
    }
}

export default RequesterService;