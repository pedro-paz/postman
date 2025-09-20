import IStorageService from "interfaces/storage.service";
import { ipcRenderer } from "electron";
import IpcEvent from "constants/ipc-events";
import Collection from "models/requester/collection";
import NameSpaces from "constants/namespaces";
import Endpoint from "models/requester/endpoint";
import Utils from "utils";
import Variable from "models/requester/variable";

class ElectronStoreService implements IStorageService {
    //Collections
    async getCollections(): Promise<Collection[]> {
        const rawCollections: Record<string, Collection> = await ipcRenderer.invoke(IpcEvent.GetElectronStore, [{ namespace: NameSpaces.Collections }]);
        const rawEndpoints: Record<string, Record<string, Endpoint>> = await ipcRenderer.invoke(IpcEvent.GetElectronStore, [{ namespace: NameSpaces.Endpoints }]);
        const collections = Object.keys(rawCollections ?? {})?.map(x => rawCollections[x])?.sort((a,b) => a.index - b.index) ?? []
        collections.forEach(collection => {
            if (rawEndpoints[collection.id])
                collection.endpoints = 
                    Object.keys(rawEndpoints[collection.id])
                    ?.map(endpointId => rawEndpoints[collection.id][endpointId])
                    ?.map((endpoint) => ({...endpoint }))
                    ?.sort((a,b) => a.index - b.index) ?? []
        })
        return collections;
    }

    async getCollection(collectionId: string): Promise<Collection> {
        const collections = await this.getCollections();
        return collections.find(x => x.id == collectionId)
    }

    async removeCollection(collectionId: string): Promise<boolean> {
        await ipcRenderer.invoke(IpcEvent.DeleteElectronStore, [{
            namespace: `${NameSpaces.Collections}.${collectionId}`,
        }])

        await ipcRenderer.invoke(IpcEvent.DeleteElectronStore, [{
            namespace: `${NameSpaces.Endpoints}.${collectionId}`,
        }])

        return true
    }

    async renameCollection(collectionId: string, name: string): Promise<boolean> {
        await ipcRenderer.invoke(IpcEvent.SetElectronStore, [{
            namespace: `${NameSpaces.Collections}.${collectionId}.name`,
            data: name
        }])
        return true
    }

    async addCollection(collection: Collection): Promise<boolean> {
        collection.id = collection.id ?? Utils.CreateId()
        await ipcRenderer.invoke(IpcEvent.SetElectronStore, [{ 
            namespace: `${NameSpaces.Collections}.${collection.id}`, 
            data: collection 
        }])
        return true
    }

    //Endpoints
    async addEndpoint(collectionId: string, endpoint: Endpoint): Promise<boolean> {
        const collection = await this.getCollection(collectionId); 
        endpoint.id = Utils.CreateId()
        endpoint.index = (collection?.endpoints?.sort((a,b) => a.index - b.index).pop()?.index ?? 0) + 1;

        await ipcRenderer.invoke(IpcEvent.SetElectronStore, [{
            namespace: `${NameSpaces.Endpoints}.${collectionId}.${endpoint.id}`,
            data: endpoint
        }])
        return true
    }

    async removeEndpoint(collectionId: string, endpointId: string): Promise<boolean> {
        await ipcRenderer.invoke(IpcEvent.DeleteElectronStore, [{
            namespace: `${NameSpaces.Endpoints}.${collectionId}.${endpointId}`,
        }])
        return true;
    }

    async renameEndpoint(collectionId: string, endpointId: string, name: string): Promise<boolean> {
        await ipcRenderer.invoke(IpcEvent.SetElectronStore, [{
            namespace: `${NameSpaces.Endpoints}.${collectionId}.${endpointId}.name`,
            data: name
        }])
        return true
    }

    async editEndpoint(collectionId: string, endpoint: Endpoint): Promise<boolean> {
        await ipcRenderer.invoke(IpcEvent.SetElectronStore, [{
            namespace: `${NameSpaces.Endpoints}.${collectionId}.${endpoint.id}`,
            data: endpoint
        }])
        return true
    } 

    async moveEndpoint(fromCollectionId: string, movedEndpoint: Endpoint, toCollectionId: string, toIndex: number): Promise<Collection[]> {
        const toCollection = await this.getCollection(toCollectionId);
        const endpoints = toCollection.endpoints.filter(x => x.id != movedEndpoint.id);

        //Add Endpoint To Destination Collection
        if (fromCollectionId != toCollectionId)
            await ipcRenderer.invoke(IpcEvent.SetElectronStore, [{
                namespace: `${NameSpaces.Endpoints}.${toCollectionId}.${movedEndpoint.id}`,
                data: movedEndpoint
            }])

        //Add Endpoint At Given Position
        endpoints.splice(toIndex < 0 ? 0 : toIndex, 0, movedEndpoint); 

        //Patch Index of Destination Collection Endpoints
        endpoints.forEach(async (endpoint,index) => {
            await ipcRenderer.invoke(IpcEvent.SetElectronStore, [{
                namespace: `${NameSpaces.Endpoints}.${toCollectionId}.${endpoint.id}.index`,
                data: index
            }])
        });

        //Remove Endpoint from Original Collection
        if (fromCollectionId != toCollectionId)
            await ipcRenderer.invoke(IpcEvent.DeleteElectronStore, [{
                namespace: `${NameSpaces.Endpoints}.${fromCollectionId}.${movedEndpoint.id}`,
            }])
    
        return this.getCollections();
    }

    //Variables
    async getVariables(): Promise<Record<string, Variable>> {
        const variables = await ipcRenderer.invoke(IpcEvent.GetElectronStore, [{
            namespace: `${NameSpaces.Variables}`
        }]) as Record<string, Variable> ?? {};

        return variables;
    }

    async editVariable(variable: Variable): Promise<boolean>{
        await ipcRenderer.invoke(IpcEvent.SetElectronStore, [{
            namespace: `${NameSpaces.Variables}.${variable.name}`,
            data: variable
        }])
        return true
    }
}

export default ElectronStoreService;