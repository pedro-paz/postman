import Endpoint from "./endpoint";
import RequestResponse from "./response";

interface EndpointTab { 
    response?: RequestResponse, 
    isEdit?: boolean,
    isLoading?: boolean, 
    collectionId: string, 
    endpoint: Endpoint 
}

export default EndpointTab;