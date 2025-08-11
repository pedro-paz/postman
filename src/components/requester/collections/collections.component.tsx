import Namespaces from "constants/namespaces";
import Collection from "models/requester/collection";
import { useServices } from "app/providers/service.provider";
import { useEffect, useState } from 'react';
import Utils from "utils";
import Endpoint from "models/requester/endpoint";
import Method from "constants/method";

const CollectionsComponent = () => {
    const [collections, setCollections] = useState<Collection[]>([])
    const { storageService } = useServices();

    useEffect(() => {
        storageService.get<Collection[]>(Namespaces.Collections)
            .then(x => (setCollections(x ?? [])))
    },[])

    const onAddCollectionClicked = () => {
        const endpoint = {
            method: Method.GET,
            name: "New Request",
            id: Utils.CreateId()
        } as Endpoint;

        const savedCollections = [
            ...collections, 
            {
                endpoints: [endpoint],
                name: "New Collection",
                id: Utils.CreateId()
            } as Collection
        ]
        
        storageService.add(Namespaces.Collections, savedCollections);
        setCollections(savedCollections)
    }

    return (
        <div>
            <div style={{display:"flex"}}>
                <button onClick={onAddCollectionClicked}>Add</button>
                <input placeholder="Search Collection"></input>
            </div>
            <div>
                {collections?.map(collection =>
                    <div key={collection.id}>
                        <div>
                            {collection.name}
                        </div>
                        <div>
                            {collection.endpoints?.map(endpoint => 
                                <div style={{display:'flex'}}>
                                    <div style={{marginRight:2}}>{endpoint.method}</div>
                                    <div>{endpoint.name}</div>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default CollectionsComponent;