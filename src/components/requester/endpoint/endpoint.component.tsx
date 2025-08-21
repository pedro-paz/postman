import { ChangeEvent, KeyboardEvent, useEffect, useRef, useState } from "react"
import { useServices } from "app/providers/service.provider";
import RequestResponse from "models/requester/response";
import Method from "constants/method";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "state/store";
import { editCurrentTab, saveEndpoint } from "state/slices";
import Utils from "utils";

const EndpointComponent = () => {
    const [ response, setResponse ] = useState(new RequestResponse());
    const endpoint = useSelector((state: RootState) => state.endpoint?.currentTab?.endpoint)
    const collectionId = useSelector((state: RootState) => state.endpoint?.currentTab?.collectionId)
    const dispatch = useDispatch<AppDispatch>();


    useEffect(() => {
        if (endpoint && !endpoint?.headers?.length)
            dispatch(editCurrentTab({
                ...endpoint, 
                headers:[{key:"", value:"", id:Utils.CreateId()}]
            }))
    },[endpoint])

    const onSendButtonClicked = async () => {       
        // const result = await requesterService.performRequest(editEndpoint);
        // setResponse(result)
    }

    const onSaveButtonClicked = () => {
        dispatch(saveEndpoint({collectionId, endpoint}))
    }

    const onMethodChanged = (event: ChangeEvent<HTMLSelectElement>) => {
        const method = event.currentTarget.value as Method;
        dispatch(editCurrentTab({...endpoint, method }))
    }

    const onUrlChanged = (event: ChangeEvent<HTMLInputElement>) => {
        dispatch(editCurrentTab({...endpoint, url: event.currentTarget.value}))
    }

    const onHeaderKeyUp = (e:KeyboardEvent<HTMLInputElement>, i:number) => {        
        if (i == endpoint.headers.length - 1 && e.currentTarget.value.length > 0)
            dispatch(editCurrentTab({
                ...endpoint, 
                headers: [...endpoint.headers, {id: Utils.CreateId(), key: "", value: ""}]
            }))
    }

    const onHeaderChange = (e:ChangeEvent<HTMLInputElement>, index:number, property: 'value' | 'key') => {    
        dispatch(editCurrentTab({
            ...endpoint, 
            headers: endpoint.headers.map((x,i) => index == i ? {...x, [property]: e.currentTarget.value} : x)
        }))
    }
    
    const onRemoveHeaderButtonClicked = (index:number) => {
         dispatch(editCurrentTab({
            ...endpoint, 
            headers: endpoint.headers.filter((_,i) => i != index)
        }))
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
                    {endpoint?.headers?.map(({key, value}, i) => {
                        return <tr key={i}>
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
                                    value={value} 
                                    onChange={(e) => onHeaderChange(e,i,'value')} 
                                    onKeyUp={(e) => onHeaderKeyUp(e,i)}  
                                />
                            </td>
                            <td style={{width:0}}>
                                {i < endpoint.headers?.length - 1 ? 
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