import RequestResponse from "../models/response";

export default interface IRequesterService {
    performRequest(
        url: string,
        method: string,
        headers?: { [header: string]: string }
    ): Promise<RequestResponse>
}