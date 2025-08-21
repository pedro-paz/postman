import { ChangeEvent, KeyboardEvent, useEffect, useRef, useState } from "react"
import { useServices } from "app/providers/service.provider";
import RequestResponse from "models/requester/response";
import styles from "./endpoint.module.scss"
import Endpoint from "models/requester/endpoint";
import Method from "constants/method";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "state/store";
import { editCurrentEndpoint, saveEndpoint } from "state/slices";

const EndpointComponent = () => {
    const { requesterService } = useServices();
    const [ response, setResponse ] = useState(new RequestResponse());
    const endpoint = useSelector((state: RootState) => state.endpoint?.currentEndpoint?.endpoint)
    const collectionId = useSelector((state: RootState) => state.endpoint?.currentEndpoint?.collectionId)
    const dispatch = useDispatch<AppDispatch>();


    const onSendButtonClicked = async () => {       
        // const result = await requesterService.performRequest(editEndpoint);
        // setResponse(result)
    }

    const onSaveButtonClicked = () => {
        dispatch(saveEndpoint({collectionId, endpoint}))
    }

    const onMethodChanged = (event: ChangeEvent<HTMLSelectElement>) => {
        const method = event.currentTarget.value as Method;
        dispatch(editCurrentEndpoint({...endpoint, method }))
    }

    const onUrlChanged = (event: ChangeEvent<HTMLInputElement>) => {
        dispatch(editCurrentEndpoint({...endpoint, url: event.currentTarget.value}))
    }

    const onHeaderKeyUp = (e:KeyboardEvent<HTMLInputElement>, i:number) => {        
        // if (i == endpoint.headers.length - 1 && e.currentTarget.value.length > 0){
        //     setEditEndpoint({...editEndpoint, headers: [...editEndpoint.headers, {id: Utils.CreateId(), key: "", value: ""}]})
        // }            
    }

    const onHeaderChange = (e:ChangeEvent<HTMLInputElement>, i:number, property: 'value' | 'key') => {    
        // const {headers} = editEndpoint;
        // headers[i][property] = e.currentTarget.value
        // setEditEndpoint({...editEndpoint, headers: [...headers]})

    }
    
    const onRemoveHeaderButtonClicked = (index:number) => {
        // const {headers} = editEndpoint;
        // setEditEndpoint({...editEndpoint, headers: [...headers.filter((x,i) => i != index)]})
    }

    if(endpoint == null)
        return <div>No endpoint</div>

    return <>
        <div>
            <button onClick={onSaveButtonClicked}>Save</button>
            <div style={{display:"flex"}}>
                <select value={endpoint.method} onChange={onMethodChanged}>
                    {Object.keys(Method).map(x => 
                        <option key={x} value={x}>{x}</option>
                    )}
                </select>
                <input  
                    onChange={onUrlChanged}
                    value={endpoint?.url ?? ""}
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
                    {endpoint.headers?.map(({key, value}, i) => {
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
                                {i < endpoint.headers.length - 1 ? 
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