import Collection from "models/requester/collection";
import Endpoint from "models/requester/endpoint";

export default interface IStorageService {
    //get
    getCollections(): Promise<Collection[]>;

    //collection
    addCollection(collection: Collection): Promise<boolean>;
    removeCollection(collectionId: string): Promise<boolean>;
    renameCollection(collectionId: string, name: string): Promise<boolean>

    //endpoint
    addEndpoint(collectionId:string, endpoint: Endpoint) : Promise<boolean>;
    editEndpoint(collectionId: string, endpoint: Endpoint): Promise<boolean>;
    removeEndpoint(collectionId: string, endpointId: string): Promise<boolean>;
    renameEndpoint(collectionId: string, endpointId: string, name:string): Promise<boolean>
}
