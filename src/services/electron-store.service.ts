import IStorageService from "interfaces/storage.service";
import { ipcRenderer } from "electron";
import IpcEvent from "constants/ipc-events";
import Collection from "models/requester/collection";
import NameSpaces from "constants/namespaces";
import Endpoint from "models/requester/endpoint";
import Utils from "utils";
import Variable from "models/requester/variable";

class ElectronStoreService implements IStorageService {
    //Colections
    async getCollections(): Promise<Collection[]> {
        const rawCollections: Record<string, Collection> = await ipcRenderer.invoke(IpcEvent.GetElectronStore, [{ namespace: NameSpaces.Collections }]);
        const rawEndpoints: Record<string, Record<string, Endpoint>> = await ipcRenderer.invoke(IpcEvent.GetElectronStore, [{ namespace: NameSpaces.Endpoints }]);
        const collections = Object.keys(rawCollections).map(x => rawCollections[x])
        collections.forEach(collection => {
            if (rawEndpoints[collection.id])
                collection.endpoints = Object.keys(rawEndpoints[collection.id])?.map(endpointId => rawEndpoints[collection.id][endpointId]) ?? []
        })
        return collections;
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
        endpoint.id = endpoint.id ?? Utils.CreateId()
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