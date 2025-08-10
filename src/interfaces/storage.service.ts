export default interface IStorageService {
    add<T>(namespace: string, data: T): boolean;
    get<T>(namespace: string): T;
}
