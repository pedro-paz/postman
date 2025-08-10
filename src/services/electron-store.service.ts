import IStorageService from "interfaces/storage.service";
import Store from 'electron-store'
class ElectronStoreService implements IStorageService {
    private store: Store<Record<string, unknown>>;

    constructor(){
        this.store = new Store();
    }
    add<T>(namespace: string, data: T): boolean {
        try{
            this.store.set(namespace, data);
            return true;
        }
        catch(e){
            return false
        }
    }
    get<T>(namespace: string): T {
        return this.store.get(namespace) as T;
    }
}

export default ElectronStoreService;