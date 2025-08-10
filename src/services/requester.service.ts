import IRequesterService from "interfaces/requester.service";
import Endpoint from "models/requester/endpoint";
import RequestResponse   from "models/response";
import { ipcRenderer } from 'electron'

class RequesterService implements IRequesterService {
    async performRequest(endpoint: Endpoint): Promise<RequestResponse> {
        const headers = Object.assign( {}, ...endpoint.headers
            .filter(({key}) => key?.trim())
            .map(({key,value}) => ({[key]: value})))
        

        const result = await ipcRenderer.invoke('auth',
            {
                username: "user",
                password: "password",
            },
            'password',
        )

        console.log(result);

        return result;
    }
}

export default RequesterService;