import { ChangeEvent, KeyboardEvent, useState } from "react"
import { useServices } from "providers/service.provider";
import RequestResponse from "models/response";
import styles from "./requester.module.scss"
import Endpoint from "models/requester/endpoint";
import Method from "models/requester/method";

const RequesterPage = () => {
    const { requesterService } = useServices();
    const [ endpoint, setEndpoint] = useState(new Endpoint(
        "https://imdb236.p.rapidapi.com/api/imdb/search?type=movie&genre=Drama&rows=25&sortOrder=ASC&sortField=id", 
        Method.GET,
        [
            {key: "x-rapidapi-host", value:"imdb236.p.rapidapi.com"},
            {key: "x-rapidapi-key", value:"701bd9ce85msh852ee44f9f26a47p190637jsn88952a39f929"},
        ]
    ));
    const [ response, setResponse] = useState(new RequestResponse());
    
    const onMethodChanged = (event: ChangeEvent<HTMLSelectElement>) => {
        const method = event.currentTarget.value as Method;
        setEndpoint({...endpoint, method })
    }

    const onUrlChanged = (event: ChangeEvent<HTMLInputElement>) => {
        setEndpoint({...endpoint, url: event.currentTarget.value})
    }

    const onSendButtonClicked = async () => {       
        const result = await requesterService.performRequest(endpoint);
        setResponse(result)
    }

    const onHeaderKeyUp = (e:KeyboardEvent<HTMLInputElement>, i:number) => {        
        if (i == endpoint.headers.length - 1 && e.currentTarget.value.length > 0){
            setEndpoint({...endpoint, headers: [...endpoint.headers, {key: "", value: ""}]})
        }            
    }

    const onHeaderChange = (e:ChangeEvent<HTMLInputElement>, i:number, property: 'value' | 'key') => {    
        const {headers} = endpoint;
        headers[i][property] = e.currentTarget.value
        setEndpoint({...endpoint, headers: [...headers]})

    }
    
    const onRemoveHeaderButtonClicked = (index:number) => {
        const {headers} = endpoint;
        setEndpoint({...endpoint, headers: [...headers.filter((x,i) => i != index)]})
    }

    return <>
        <div style={{display:"flex"}}>
            <select value={endpoint.method} onChange={onMethodChanged}>
                {Object.keys(Method).map(x => 
                    <option value={x}>{x}</option>
                )}
            </select>
            <input  
                onChange={onUrlChanged}
                value={endpoint.url}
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
                {endpoint.headers.map(({key, value}, i) => {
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
    </>;
}

export default RequesterPage;