import Method from "constants/method";
import Header from "./header";

interface Endpoint {
    url: string, 
    method: Method, 
    headers: Header[],
    name: string, 
    id: string
}

export default Endpoint;