import { KeyboardEvent, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "state/store";
import { editCurrentTab, selectCurrentTab, setEndpointHeaders } from "state/slices";
import Utils from "utils";
import VariableInput from "components/requester/variable-input/variable-input";

const HeadersComponent = () => {
    const {endpoint } = useSelector(selectCurrentTab) ?? {}
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        dispatch(setEndpointHeaders(endpoint))
    },[endpoint])

    const onHeaderKeyUp = (e:KeyboardEvent<HTMLDivElement>, i:number) => {        
        if (i == endpoint.headers.length - 1 && e.currentTarget.textContent.length > 0)
            dispatch(editCurrentTab({
                ...endpoint, 
                headers: [...endpoint.headers, {id: Utils.CreateId(), key: "", value: ""}]
            }))
    }

    const onHeaderChange = (value: string, index:number, property: 'value' | 'key') => {    
        dispatch(editCurrentTab({
            ...endpoint, 
            headers: endpoint.headers.map((x,i) => index == i ? {...x, [property]: value} : x)
        }))
    }
    
    const onRemoveHeaderButtonClicked = (index:number) => {
         dispatch(editCurrentTab({
            ...endpoint, 
            headers: endpoint.headers.filter((_,i) => i != index)
        }))
    }

    return <>
      {endpoint?.headers?.map(({key, value}, i) => 
        <div key={i} style={{display:'flex', width:'100%'}}>
            <div style={{width:"50%", whiteSpace: "nowrap", overflow:'hidden'}}>
                <VariableInput 
                    style={{padding:0}} 
                    value={key} 
                    onChange={(e) => onHeaderChange(e,i,'key')} 
                    onKeyUp={(e) => onHeaderKeyUp(e,i)}
                />

            </div>
            <div style={{width:"50%", whiteSpace: "nowrap"}}>
                <VariableInput 
                    style={{width:'100%', padding:0, overflow:'hidden'}} 
                    value={value} 
                    onChange={(e) => onHeaderChange(e,i,'value')} 
                    onKeyUp={(e) => onHeaderKeyUp(e,i)}
                />
            </div>
            <div style={{width:25}}>
                {i < endpoint.headers?.length - 1 ? 
                    <button onClick={() => onRemoveHeaderButtonClicked(i)}>X</button> : 
                    null}
            </div>
        </div>
        )}
    </>

}

export default HeadersComponent;