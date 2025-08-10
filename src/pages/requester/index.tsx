import { ChangeEvent, KeyboardEvent, useState } from "react"
// import { useServices } from "providers/service.provider";
import RequestResponse from "models/response";
import styles from "./requester.module.scss"

const RequesterPage = () => {
    // const { requesterService } = useServices();

    const [form, setForm] = useState({
        operation: 'GET',
        url: '',
        response: null as RequestResponse,
    });

    const [headers, setHeaders] = useState([{header:'', value:''}]);

    const onOperationChanged = (event: ChangeEvent<HTMLSelectElement>) => {
        setForm({...form, operation: event.currentTarget.value})
    }

    const onUrlChanged = (event: ChangeEvent<HTMLInputElement>) => {
        setForm({...form, url: event.currentTarget.value})
    }

    const onSendButtonClicked = async () => {
        const temp = {} as { [header: string]: string };
        headers
            .filter(x => x.header && x.header?.trim() != "")
            .forEach(x => temp[x.header] = x.value)
        
        // const response = await requesterService.performRequest(
        //     form.url, 
        //     form.operation,
        //     temp
        // );
        // setForm({...form, response});
    }

    const onHeaderKeyUp = (e:KeyboardEvent<HTMLInputElement>, i:number) => {        
        if (i == headers.length - 1 && e.currentTarget.value.length > 0){
            setHeaders([...headers, {header: "", value: ""}])
        }            
    }

    const onHeaderChange = (e:ChangeEvent<HTMLInputElement>, i:number, property:'header'|'value') => {        
        headers[i][property] = e.currentTarget.value
        setHeaders([...headers]);
    }
    
    const onRemoveHeaderButtonClicked = (index:number) => {
        setHeaders([...headers.filter((x,i) => i != index)])
    }

    return <>
        <div style={{display:"flex"}}>
            <select value={form.operation} onChange={onOperationChanged}>
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PATCH">PATCH</option>
            </select>
            <input  
                onChange={onUrlChanged}
                value={form.url}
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
                {headers.map(({header, value}, i) => {
                    return <tr key={i}>
                        <td>
                            <input style={{width:'100%', padding:0}} value={header} onChange={(e) => onHeaderChange(e,i,'header')} onKeyUp={(e) => onHeaderKeyUp(e,i)}/>
                        </td>
                        <td>
                            <input style={{width:'100%', padding:0}} value={value} onChange={(e) => onHeaderChange(e,i,'value')} onKeyUp={(e) => onHeaderKeyUp(e,i)}  />
                        </td>
                        <td style={{width:0}}>
                            {i < headers.length - 1 ? <button onClick={() => onRemoveHeaderButtonClicked(i)}>X</button> : null}
                        </td>
                    </tr>
                })}
            </tbody>
        </table>
        <div>
            <textarea
                placeholder="Response"
                value={JSON.stringify(form.response?.body, null, 4)}
                disabled 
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