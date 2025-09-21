import Collection from "models/requester/collection";
import { ChangeEvent, useEffect, useRef, useState } from 'react';
import Endpoint from "models/requester/endpoint";
import { addCollection, addEndpoint, cloneEndpoint, moveEndpoint, openTab, removeCollection, removeEndpoint, renameCollection, renameEndpoint } from "state/slices";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "state/store";

const CollectionsComponent = () => {
    const [ listedCollections, setListedCollections ] = useState<Collection[]>([])
    const [ rename, setRename] = useState<{id: string, value: string}>(null);
    const [ search, setSearch ] = useState("");
    const [ moveIndicator, setMoveIndicator] = useState<{above?:boolean, id: string}>(null);
    const draggedItem = useRef<{collectionId: string, endpoint: Endpoint}>(null);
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

    const handleDragStart = (event:React.DragEvent<HTMLDivElement>, collectionId: string, endpoint:Endpoint ) => {
        draggedItem.current = {collectionId, endpoint};
    };

    const handleDragOverCollection = (event:React.DragEvent<HTMLDivElement>, collectionId :string ) => {
        event.preventDefault()
        setMoveIndicator({id: collectionId})
    };

    const handleDropCollection = (event:React.DragEvent<HTMLDivElement>, toCollectionId: string) => {
        event.preventDefault();
        const {collectionId: fromCollectionId, endpoint: fromEndpoint} = draggedItem.current;
        
        dispatch(moveEndpoint({
            fromCollectionId, 
            fromEndpoint,
            toCollectionId,
            toIndex: 0
        }))
    };

    const handleDragOverEndpoint = (event:React.DragEvent<HTMLDivElement>, endpoint:Endpoint) => {
        event.preventDefault()
        const elementRect = event.currentTarget.getBoundingClientRect();
        const moveAbove = (elementRect.height / 2) > event.clientY - elementRect.y;
        setMoveIndicator({above: moveAbove, id: endpoint.id})
    };

    const handleDropEndpoint = (event:React.DragEvent<HTMLDivElement>, toCollectionId: string, endpoint: Endpoint, index:number) => {
        event.preventDefault();
        const {collectionId: fromCollectionId, endpoint: fromEndpoint} = draggedItem.current;

        const elementRect = event.currentTarget.getBoundingClientRect();
        const moveAbove = (elementRect.height / 2) > event.clientY - elementRect.y;
        const toIndex = index + (moveAbove ? 0 : 1)
        
        dispatch(moveEndpoint({
            fromCollectionId, 
            fromEndpoint,
            toCollectionId,
            toIndex
        }))
    };

    return (
        <div style={{background:'blue', overflow:'hidden auto', height:'100%'}}>
            <div style={{display:"flex", position:'sticky', top:0, zIndex: 2}}>
                <button onClick={onAddCollectionClicked}>Add</button>
                <input value={search} placeholder="Search Collection" onChange={onSearchChange}></input>
            </div>
            <div>
                {listedCollections?.map((collection) =>
                    <div key={collection.id}>
                        <div style={{display:'flex', position:'relative'}}>
                            {moveIndicator?.id == collection.id &&
                                <div style={{
                                    position:'absolute', 
                                    left:0, 
                                    right: 0, 
                                    bottom: -2,
                                    height: 4, 
                                    background:'black'
                                }}/>
                            }
                            <div
                                onDragOver={(e) => handleDragOverCollection(e, collection.id)}
                                onDrop={(e) => handleDropCollection(e, collection.id)}
                                style={{flexGrow:1, marginRight:5}}>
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
                        <div>
                            {collection.endpoints?.map((endpoint,index) => 
                                <div 
                                    draggable 
                                    onDragStart={(e) => handleDragStart(e, collection.id, endpoint)}
                                    onDragOver={(e) => handleDragOverEndpoint(e, endpoint)}
                                    onDrop={(e) => handleDropEndpoint(e, collection.id, endpoint, index)}
                                    onClick={() => onEndpointClicked(collection.id, endpoint)} 
                                    onDragEnd={() => setMoveIndicator(null)}
                                    key={endpoint.id}   
                                    style={{
                                        display:'flex', 
                                        fontSize:12, 
                                        height:25, 
                                        position:'relative',
                                        paddingLeft:10
                                    }}
                                >
                                    {moveIndicator?.id == endpoint.id && 
                                        <div style={{
                                            position:'absolute', 
                                            left:0, 
                                            right: 0, 
                                            top: moveIndicator.above ? -2 : 'unset',
                                            bottom: !moveIndicator.above ? -2 : 'unset',
                                            height: 4, 
                                            background:'black'
                                        }}/>
                                    }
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