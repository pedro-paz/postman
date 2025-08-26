import Endpoint from "models/requester/endpoint";
import RequestResponse from "../models/requester/response";
import Variable from "models/requester/variable";

export default interface IRequesterService {
    performRequest(endpoint: Endpoint, variables: Variable[]): Promise<RequestResponse>
}