export default interface IStorageService {
    initialize(): void;
    add<T>(namespace: string, data: T): boolean;
    get<T>(namespace: string): T;
}
