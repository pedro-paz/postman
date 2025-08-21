import { ChangeEvent, KeyboardEvent, useEffect, useRef, useState } from "react"
import { useServices } from "app/providers/service.provider";
import RequestResponse from "models/requester/response";
import styles from "./endpoint.module.scss"
import Endpoint from "models/requester/endpoint";
import Method from "constants/method";
import Utils from "utils";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "state/store";
import { saveEndpoint } from "state/slices";

const EndpointComponent = () => {
    const { requesterService } = useServices();
    const [ editEndpoint, setEditEndpoint ] = useState({} as Endpoint);
    const [ response, setResponse ] = useState(new RequestResponse());
    const {storageService} = useServices();
    const savedEndpoint = useSelector((state: RootState) => state.endpoint?.currentEndpoint)
    const collectionId = useRef("");
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        setEditEndpoint(savedEndpoint?.endpoint)
        collectionId.current = savedEndpoint?.collectionId;
    },[savedEndpoint])

    const onMethodChanged = (event: ChangeEvent<HTMLSelectElement>) => {
        const method = event.currentTarget.value as Method;
        setEditEndpoint({...editEndpoint, method })
    }

    const onUrlChanged = (event: ChangeEvent<HTMLInputElement>) => {
        setEditEndpoint({...editEndpoint, url: event.currentTarget.value})
    }

    const onSendButtonClicked = async () => {       
        const result = await requesterService.performRequest(editEndpoint);
        setResponse(result)
    }

    const onHeaderKeyUp = (e:KeyboardEvent<HTMLInputElement>, i:number) => {        
        if (i == editEndpoint.headers.length - 1 && e.currentTarget.value.length > 0){
            setEditEndpoint({...editEndpoint, headers: [...editEndpoint.headers, {id: Utils.CreateId(), key: "", value: ""}]})
        }            
    }

    const onHeaderChange = (e:ChangeEvent<HTMLInputElement>, i:number, property: 'value' | 'key') => {    
        const {headers} = editEndpoint;
        headers[i][property] = e.currentTarget.value
        setEditEndpoint({...editEndpoint, headers: [...headers]})

    }
    
    const onRemoveHeaderButtonClicked = (index:number) => {
        const {headers} = editEndpoint;
        setEditEndpoint({...editEndpoint, headers: [...headers.filter((x,i) => i != index)]})
    }

    const onSaveButtonClicked = () => {
        dispatch(saveEndpoint({collectionId: collectionId.current, endpoint: editEndpoint}))
    }

    if(editEndpoint == null)
        return <div>No endpoint</div>

    return <>
        <div>
            <button onClick={onSaveButtonClicked}>Save</button>
            <div style={{display:"flex"}}>
                <select value={editEndpoint.method} onChange={onMethodChanged}>
                    {Object.keys(Method).map(x => 
                        <option key={x} value={x}>{x}</option>
                    )}
                </select>
                <input  
                    onChange={onUrlChanged}
                    value={editEndpoint?.url ?? ""}
                    placeholder="URL"
                    style={{flexGrow:1}}
                />
                <button onClick={onSendButtonClicked}>Send</button>
            </div>
            <table style={{width:'100%'}}>
                <thead>
                    <tr>
                        <td>Header</td>
                        <td>Key</td>
                        <td></td>
                    </tr>
                </thead>
                <tbody>
                    {editEndpoint.headers?.map(({key, value}, i) => {
                        return <tr key={key}>
                            <td>
                                <input 
                                    style={{width:'100%', padding:0}} 
                                    value={key} 
                                    onChange={(e) => onHeaderChange(e,i,'key')} 
                                    onKeyUp={(e) => onHeaderKeyUp(e,i)}
                                />
                            </td>
                            <td>
                                <input 
                                    style={{width:'100%', padding:0}} 
                                    value={value} onChange={(e) => onHeaderChange(e,i,'value')} 
                                    onKeyUp={(e) => onHeaderKeyUp(e,i)}  
                                />
                            </td>
                            <td style={{width:0}}>
                                {i < editEndpoint.headers.length - 1 ? 
                                    <button onClick={() => onRemoveHeaderButtonClicked(i)}>X</button> : 
                                    null}
                            </td>
                        </tr>
                    })}
                </tbody>
            </table>
            <div>
                <textarea
                    placeholder="Response"
                    disabled 
                    value={response.body}
                    style={{
                        width:'100%',
                        padding:'0',
                        minHeight:'200px', 
                        resize:'none'
                    }}  
                />
            </div>
        </div>
    </>
}

export default EndpointComponent;