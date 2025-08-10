import IRequesterService from "interfaces/requester.service";
import RequestResponse   from "models/response";

class RequesterService implements IRequesterService {
    async performRequest(url: string, method: string, headers: { [header:string] : string}): Promise<RequestResponse> {
        const response = await fetch(url, { method, headers })
        const body = await response.json()
        return {
            status: response.status,
            body
        }
    }
}

export default RequesterService;