import Method from "models/requester/method";
import Header from "./header";

class Endpoint {
    constructor(url: string, method: Method, headers: Header[]){
        this.method = method;
        this.headers = headers
        this.url = url;  
    }
    url: string;
    method: Method;
    headers: Header[]
}

export default Endpoint;