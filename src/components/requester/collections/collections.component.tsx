import Collection from "models/requester/collection";
import { ChangeEvent, useEffect, useState } from 'react';
import Endpoint from "models/requester/endpoint";
import { addCollection, addEndpoint, cloneEndpoint, openTab, removeCollection, removeEndpoint, renameCollection, renameEndpoint } from "state/slices";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "state/store";

const CollectionsComponent = () => {
    const [ listedCollections, setListedCollections ] = useState<Collection[]>([])
    const [ rename, setRename] = useState<{id: string, value: string}>(null);
    const [ search, setSearch ] = useState("");
    const collections = useSelector<RootState>(state => state.endpoint.collections) as Collection[]
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        if (!collections) return;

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
        dispatch(addCollection())
    }

    const onRemoveCollectionClicked = (collectionId: string) => {
        dispatch(removeCollection({collectionId}))
    }

    const onCollectionNameChanged = (collectionId: string) => {
        dispatch(renameCollection({collectionId, name: rename.value}))
        setRename(null);
    }

    const onEndpointNameChanged = (collectionId: string, endpointId: string) => {
        dispatch(renameEndpoint({collectionId, endpointId, name: rename.value}))
        setRename(null);
    }

    const onRemoveEndpointClicked = (event: React.MouseEvent, collectionId: string, endpointId: string) => {
        event.stopPropagation();
        dispatch(removeEndpoint({collectionId, endpointId}))
    }

    const onNewEndpointClicked = (collectionId: string) => {
        dispatch(addEndpoint({collectionId}))
    }

    const onSearchChange = (event:ChangeEvent<HTMLInputElement>) => {
        const search = event.currentTarget.value?.trim() ?? ""
        setSearch(search)
    }   

    const onEndpointClicked = (collectionId: string, endpoint:Endpoint) => {
        dispatch(openTab({collectionId, endpoint}))
    }  
    
    const onCloneClicked = (e: React.MouseEvent, collectionId: string, endpoint:Endpoint) => {
        dispatch(cloneEndpoint({collectionId, endpoint}))
        e.stopPropagation()
    }  

    const onRenameClicked = (e: React.MouseEvent, id: string, value: string) => {
        setRename({id, value}); 
        e.stopPropagation()
    }

    useEffect(() => {
        console.log(rename)
    },[rename])

    return (
        <div style={{background:'blue', overflow:'hidden auto', height:'100%'}}>
            <div style={{display:"flex", position:'sticky', top:0}}>
                <button onClick={onAddCollectionClicked}>Add</button>
                <input value={search} placeholder="Search Collection" onChange={onSearchChange}></input>
            </div>
            <div>
                {listedCollections?.map((collection) =>
                    <div key={collection.id}>
                        <div style={{display:'flex'}}>
                            <div style={{flexGrow:1, marginRight:5}}>
                                {rename && rename.id == collection.id ?
                                    <input 
                                        onBlur={() => onCollectionNameChanged(collection.id)} 
                                        value={rename.value} 
                                        ref={(element) => {element?.focus();}}
                                        onChange={(e) => setRename({...rename, value: e.currentTarget.value})}
                                    /> :
                                    <span style={{whiteSpace:"nowrap"}}>{collection.name}</span> 

                                }
                            </div>
                            <button title="Rename Collection" onClick ={() => setRename({id: collection.id, value: collection.name})}>R</button>
                            <button title="Add Endpoint" onClick ={() => onNewEndpointClicked(collection.id)}>+</button>
                            <button title="Remove Collection" onClick ={() => onRemoveCollectionClicked(collection.id)}>x</button>
                        </div>
                        <div style={{marginLeft:10}}>
                            {collection.endpoints?.map(endpoint => 
                                <div onClick={() => onEndpointClicked(collection.id, endpoint)} key={endpoint.id} style={{display:'flex', fontSize:12}}>
                                    <div style={{marginRight:2}}>{endpoint.method}</div>
                                    <div style={{flexGrow:1}}>
                                        {rename && rename.id == endpoint.id ?
                                            <input  
                                                onBlur={() => onEndpointNameChanged(collection.id, endpoint.id)} 
                                                value={rename.value} 
                                                ref={(element) => {element?.focus();}}
                                                onChange={(e) => setRename({...rename, value: e.currentTarget.value})}
                                            /> : 
                                            <span>{endpoint.name}</span> 

                                         }
                                    </div>
                                    <button title="Clone Endpoint"  style={{fontSize:8, fontWeight:"bold"}} onClick={(e) => {onCloneClicked(e,collection.id, endpoint)}}>C</button>
                                    <button title="Rename Endpoint" style={{fontSize:8, fontWeight:"bold"}} onClick={(e) => {onRenameClicked(e,endpoint.id, endpoint.name)}}>R</button>
                                    <button title="Remove Endpoint" style={{fontSize:8, fontWeight:"bold"}} onClick={(e) => onRemoveEndpointClicked(e, collection.id, endpoint.id)}>x</button>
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