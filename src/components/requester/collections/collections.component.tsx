import Namespaces from "constants/namespaces";
import Collection from "models/requester/collection";
import { useServices } from "app/providers/service.provider";
import { ChangeEvent, useEffect, useState } from 'react';
import Utils from "utils";
import Endpoint from "models/requester/endpoint";
import Method from "constants/method";
import { openEndpoint } from "state/slices";
import { useDispatch } from "react-redux";

const CollectionsComponent = () => {
    const [ collections, setCollections ] = useState<Collection[]>([])
    const [ listedCollections, setListedCollections ] = useState<Collection[]>([])
    const [ renameId, setRenameId] = useState<string>("");
    const { storageService } = useServices();
    const [ search, setSearch ] = useState("");
    const dispatch = useDispatch();

    useEffect(() => { 
        storageService.get<Collection[]>(Namespaces.Collections).then(x => setCollections(x ?? []))
    },[])

    useEffect(() => {
        const regex = new RegExp(search,'gi');
        setListedCollections([  
            ...collections.filter(({name, endpoints}) => 
                name.match(regex) ||
                endpoints.find(endpoint => endpoint.name.match(regex))
            ).map(collection =>
                ({
                    ...collection, 
                    endpoints: collection.name.match(regex) ? 
                        collection.endpoints : 
                        collection.endpoints.filter(y => y.name.match(regex))
                })
            )] 
        )
    },[search, collections])

    
    const onAddCollectionClicked = () => {
        const savedCollections = [
            ...collections ?? [], 
            {
                endpoints: [],
                name: "New Collection " + Math.random().toString().slice(3,6),
                id: Utils.CreateId()
            } as Collection
        ]
        
        storageService.add(Namespaces.Collections, savedCollections);
        setCollections([...savedCollections])
    }

    const onRemoveCollectionClicked = (collectionId: string) => {
        const savedCollections = collections.filter(x => collectionId != x.id)
        storageService.add(Namespaces.Collections, savedCollections)
        setCollections([...savedCollections])
    }

    const onCollectionNameChanged = (event: ChangeEvent<HTMLInputElement>, collectionId: string) => {
        const collection = collections.find(x => x.id == collectionId);
        collection.name = event.currentTarget.value
        storageService.add(Namespaces.Collections, collections)
        setCollections([...collections])

    }

    const onEndpointNameChanged = (event: ChangeEvent<HTMLInputElement>, collectionId: string, endpointId: string) => {
        const collection = collections.find(x => x.id == collectionId);
        const endpoint = collection.endpoints.find(x => x.id == endpointId);
        endpoint.name = event.currentTarget.value; 
        storageService.add(Namespaces.Collections, collections)
        setCollections([...collections])

    }

    const onRemoveEndpointClicked = (collectionId: string, endpointId: string) => {
        const collection = collections.find(x => x.id == collectionId);
        collection.endpoints = collection.endpoints.filter(x => x.id !=  endpointId) 
        storageService.add(Namespaces.Collections, collections)
        setCollections([...collections])
    }

    const onRenameClicked = (id: string) => {
        setRenameId(id)
    }

    const onNewEndpointClicked = (collectionId: string) => {
        const endpoint = {
            method: Method.GET, 
            name: 'New Request ' + Math.random().toString().slice(3,6),
            headers: [{key:"", value:""}], 
            id: Utils.CreateId(), 
            url: ''
        } as Endpoint;
        const collection = collections.find(x => x.id == collectionId);
        collection.endpoints = [... collection.endpoints ?? [], endpoint]
        storageService.add(Namespaces.Collections, collections);
        setCollections([...collections])
    }

    const onSearchChange = (event:ChangeEvent<HTMLInputElement>) => {
        const search = event.currentTarget.value?.trim() ?? ""
        setSearch(search)
    }   

    const onEndpointClicked = (endpoint:Endpoint) => {
        dispatch(openEndpoint(endpoint))
    }   

    return (
        <div>
            <div style={{display:"flex"}}>
                <button onClick={onAddCollectionClicked}>Add</button>
                <input value={search} placeholder="Search Collection" onChange={onSearchChange}></input>
            </div>
            <div>
                {listedCollections?.map((collection) =>
                    <div key={collection.id}>
                        <div style={{display:'flex'}}>
                            <div style={{flexGrow:1}}>
                                {renameId != collection.id ? 
                                    <span>{collection.name}</span> :
                                    <input 
                                        onBlur={() => setRenameId("")} 
                                        value={collection.name} 
                                        ref={(element) => {element?.focus()}}
                                        onChange={(e) => onCollectionNameChanged(e, collection.id)}
                                    />
                                }
                            </div>
                            <button title="Rename Collection" onClick ={() => onRenameClicked(collection.id)}>R</button>
                            <button title="Add Endpoint" onClick ={() => onNewEndpointClicked(collection.id)}>+</button>
                            <button title="Remove Collection" onClick ={() => onRemoveCollectionClicked(collection.id)}>x</button>

                        </div>
                        <div>
                            {collection.endpoints?.map(endpoint => 
                                <div onClick={() => onEndpointClicked(endpoint)} key={endpoint.id} style={{display:'flex'}}>
                                    <div style={{marginRight:2}}>{endpoint.method}</div>
                                    <div style={{flexGrow:1}}>
                                        {renameId != endpoint.id ?
                                            <span>{endpoint.name}</span> :
                                            <input  
                                                onBlur={() => setRenameId("")} 
                                                value={endpoint.name} 
                                                ref={(element) => {element?.focus()}}
                                                onChange={(e) => onEndpointNameChanged(e, collection.id, endpoint.id)
                                            }/>
                                        }
                                    </div>
                                    <button title="Rename Endpoint" onClick={() => onRenameClicked(endpoint.id)}>R</button>
                                    <button title="Remove Endpoint" onClick={() => onRemoveEndpointClicked(collection.id, endpoint.id)}>x</button>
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