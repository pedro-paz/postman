import Endpoint from "models/requester/endpoint";
import RequestResponse from "../models/response";

export default interface IRequesterService {
    performRequest(endpoint: Endpoint): Promise<RequestResponse>
}