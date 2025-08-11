import IRequesterService from "interfaces/requester.service";
import Endpoint from "models/requester/endpoint";
import RequestResponse   from "models/requester/response";
import { ipcRenderer } from 'electron'
import IpcEvent from "constants/ipc-events";

class RequesterService implements IRequesterService {
    async performRequest(endpoint: Endpoint): Promise<RequestResponse> {
        const headers = Object.assign( {}, ...endpoint.headers
            .filter(({key}) => key?.trim())
            .map(({key,value}) => ({[key]: value})))
        const {url, method} = endpoint;

        const result = await ipcRenderer.invoke(IpcEvent.fetch,
            [{ url, request: { method, headers} }]
        )


        return result;
    }
}

export default RequesterService;