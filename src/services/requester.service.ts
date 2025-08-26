import IRequesterService from "interfaces/requester.service";
import Endpoint from "models/requester/endpoint";
import RequestResponse   from "models/requester/response";
import { ipcRenderer } from 'electron'
import IpcEvent from "constants/ipc-events";
import { AuthorizationEnum } from "models/requester/authorization";

class RequesterService implements IRequesterService {
    async performRequest(endpoint: Endpoint): Promise<RequestResponse> {
        const headers = Object.assign( {}, ...endpoint.headers
            .filter(({key}) => key?.trim())
            .map(({key,value}) => ({[key]: value})));

        const { url, method, authorization } = endpoint;
        switch (authorization.type) {
            case AuthorizationEnum.BasicAuth:
                headers["Authorization"] = btoa(`${authorization.username}:${authorization.password}`);
                break;
            case AuthorizationEnum.Jwt:
                headers["Authorization"] = `Bearer ${authorization.bearer}`;
                break;
        }

        const result = await ipcRenderer.invoke(IpcEvent.Fetch,
            [{ url, request: { method, headers} }]
        )

        return result;
    }
}

export default RequesterService;