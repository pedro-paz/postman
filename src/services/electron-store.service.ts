import IStorageService from "interfaces/storage.service";

class ElectronStoreService implements IStorageService {
    initialize(): void {
        throw new Error("Method not implemented.");
    }
    add<T>(namespace: string, data: T): boolean {
        throw new Error("Method not implemented.");
    }
    get<T>(namespace: string): T {
        throw new Error("Method not implemented.");
    }
}

export default ElectronStoreService;