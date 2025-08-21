import Collection from "models/requester/collection";
import { useServices } from "app/providers/service.provider";
import { ChangeEvent, useEffect, useState } from 'react';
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
        storageService.getCollections().then(x => setCollections(x ?? []))
    },[])

    useEffect(() => {
        const regex = new RegExp(search,'gi');
        setListedCollections([  
            ...collections.filter(({name, endpoints}) => 
                name.match(regex) ||
                endpoints?.find(endpoint => endpoint.name.match(regex))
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
        const newCollection = 
            {
                name: "New Collection " + Math.random().toString().slice(3,6),
            } as Collection
        
        
        storageService.addCollection(newCollection);
        storageService.getCollections().then(x => setCollections(x ?? []))
    }

    const onRemoveCollectionClicked = (collectionId: string) => {
        storageService.removeCollection(collectionId)
        storageService.getCollections().then(x => setCollections(x ?? []))
    }

    const onCollectionNameChanged = (event: ChangeEvent<HTMLInputElement>, collectionId: string) => {
        storageService.renameCollection(collectionId, event.currentTarget.value)
        storageService.getCollections().then(x => setCollections(x ?? []))
    }

    const onEndpointNameChanged = (event: ChangeEvent<HTMLInputElement>, collectionId: string, endpointId: string) => {
        storageService.renameEndpoint(collectionId, endpointId, event.currentTarget.value)
        storageService.getCollections().then(x => setCollections(x ?? []))
    }

    const onRemoveEndpointClicked = (collectionId: string, endpointId: string) => {
        const collection = collections.find(x => x.id == collectionId);
        collection.endpoints = collection.endpoints.filter(x => x.id !=  endpointId) 
        storageService.removeEndpoint(collectionId, endpointId)
        storageService.getCollections().then(x => setCollections(x ?? []))
    }

    const onRenameClicked = (id: string) => {
        setRenameId(id)
    }

    const onNewEndpointClicked = (collectionId: string) => {
        const endpoint = {
            method: Method.GET, 
            name: 'New Request ' + Math.random().toString().slice(3,6),
        } as Endpoint;
        storageService.addEndpoint(collectionId, endpoint);
        storageService.getCollections().then(x => setCollections(x ?? []))
    }

    const onSearchChange = (event:ChangeEvent<HTMLInputElement>) => {
        const search = event.currentTarget.value?.trim() ?? ""
        setSearch(search)
    }   

    const onEndpointClicked = (collectionId: string, endpoint:Endpoint) => {
        dispatch(openEndpoint({collectionId, endpoint}))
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
                            <div style={{flexGrow:1, marginRight:5}}>
                                {renameId != collection.id ? 
                                    <span style={{whiteSpace:"nowrap"}}>{collection.name}</span> :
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
                        <div style={{marginLeft:10}}>
                            {collection.endpoints?.map(endpoint => 
                                <div onClick={() => onEndpointClicked(collection.id, endpoint)} key={endpoint.id} style={{display:'flex', fontSize:12}}>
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
                                    <button title="Rename Endpoint" style={{fontSize:8, fontWeight:"bold"}} onClick={() => onRenameClicked(endpoint.id)}>R</button>
                                    <button title="Remove Endpoint" style={{fontSize:8, fontWeight:"bold"}} onClick={() => onRemoveEndpointClicked(collection.id, endpoint.id)}>x</button>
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