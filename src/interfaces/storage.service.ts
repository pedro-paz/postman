export default interface IStorageService {
    add<T>(namespace: string, data: T): Promise<boolean>;
    get<T>(namespace: string): Promise<T>;
}
