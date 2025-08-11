import Endpoint from "models/requester/endpoint";
import RequestResponse from "../models/requester/response";

export default interface IRequesterService {
    performRequest(endpoint: Endpoint): Promise<RequestResponse>
}