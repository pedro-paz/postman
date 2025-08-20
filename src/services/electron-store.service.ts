import IStorageService from "interfaces/storage.service";
import { ipcRenderer } from "electron";
import IpcEvent from "constants/ipc-events";
class ElectronStoreService implements IStorageService {
    async add<T>(namespace: string, data: T): Promise<boolean> {
        await ipcRenderer.invoke(IpcEvent.SetElectronStore,[{namespace, data}])
        return true
    }
    async get<T>(namespace: string): Promise<T> {
        const data = await ipcRenderer.invoke(IpcEvent.GetElectronStore, [{ namespace }]);
        return data as T;
    }
}

export default ElectronStoreService;

export const electronService = new ElectronStoreService()