import Endpoint from "./endpoint";

interface Collection {
    id: string;
    name: string;
    endpoints: Endpoint[];
    index: number;
}

export default Collection;