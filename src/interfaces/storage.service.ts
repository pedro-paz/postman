import Collection from "models/requester/collection";
import Endpoint from "models/requester/endpoint";
import Variable from "models/requester/variable";

export default interface IStorageService {
    //collection
    getCollections(): Promise<Collection[]>;
    addCollection(collection: Collection): Promise<boolean>;
    removeCollection(collectionId: string): Promise<boolean>;
    renameCollection(collectionId: string, name: string): Promise<boolean>

    //endpoint
    addEndpoint(collectionId:string, endpoint: Endpoint) : Promise<boolean>;
    editEndpoint(collectionId: string, endpoint: Endpoint): Promise<boolean>;
    removeEndpoint(collectionId: string, endpointId: string): Promise<boolean>;
    renameEndpoint(collectionId: string, endpointId: string, name:string): Promise<boolean>

    //variables
    getVariables(): Promise<Record<string, Variable>>
    editVariable(variable: Variable): Promise<boolean>
}
