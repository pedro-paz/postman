import IRequesterService from "interfaces/requester.service";
import Endpoint from "models/requester/endpoint";
import RequestResponse   from "models/response";

class RequesterService implements IRequesterService {
    async performRequest(endpoint: Endpoint): Promise<RequestResponse> {
        const headers = Object.assign( {}, ...endpoint.headers
            .filter(({key}) => key?.trim())
            .map(({key,value}) => ({[key]: value})))
        const {url, method} = endpoint;
        const response = await fetch(url, { method: `${method}`, headers });
        const body = await response.json()
        return {
            status: response.status,
            body,
        }
    }
}

export default RequesterService;