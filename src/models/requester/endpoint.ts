import Method from "constants/method";
import Header from "./header";
import { Authorization } from "./authorization";

interface Endpoint {
    url: string, 
    method: Method, 
    headers: Header[],
    name: string, 
    id: string,
    body: string;
    script:string;
    authorization: Authorization;
    index: number;
}

export default Endpoint;