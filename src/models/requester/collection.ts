import Endpoint from "./endpoint";

interface Collection {
    id: string;
    name: string;
    endpoints: Endpoint[];
}


export default Collection;