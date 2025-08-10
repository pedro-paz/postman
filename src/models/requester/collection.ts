import Endpoint from "./endpoint";
import Method from "./method";

class Collection {
    id: string;
    name: string;
    method: Method;
    endpoints: Endpoint[];
}

export default Collection;