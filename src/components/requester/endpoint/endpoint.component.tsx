import { ChangeEvent, useMemo, useState } from "react"
import Method from "constants/method";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "state/store";
import { editCurrentTab, performHttpRequest, selectCurrentTab } from "state/slices";
import VariableInput from "components/requester/variable-input/variable-input";
import TabsComponent from "components/shared/tabs/tabs.component";
import ScriptsComponent from "components/requester/endpoint/endpoint-scripts/scripts.component";
import HeadersComponent from "./headers/headers.component";
import AuthorizationComponent from "./authorization/authorization.component";

const EndpointComponent = () => {
    const {endpoint, response, loading} = useSelector(selectCurrentTab) ?? {}
    const [currentTab, setCurrentTab] = useState<string>("Authorization");
    const dispatch = useDispatch<AppDispatch>();
    const tabs = useMemo(() => [
        {title:"Authorization"},
        {title:"Headers"},
        {title:"Body"},
        {title:"Scripts"}
    ],[])

    const onSendButtonClicked = async () => {       
        dispatch(performHttpRequest({endpoint}))
    }

    const onMethodChanged = (event: ChangeEvent<HTMLSelectElement>) => {
        const method = event.currentTarget.value as Method;
        dispatch(editCurrentTab({...endpoint, method }))
    }

    const onUrlChanged = (url: string) => {
        dispatch(editCurrentTab({...endpoint, url }))
    }

    const onTabSelected = (value: string) => {
        setCurrentTab(value)
    }

    const onBodyChanged = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const body = e.currentTarget.value;
        dispatch(editCurrentTab({...endpoint, body}))
    }

    if(endpoint == null)
        return <div>No endpoint</div>

    return <>
        <div style={{flexGrow:1}}>
            <div style={{display:"flex"}}>
                <select value={endpoint.method} onChange={onMethodChanged}>
                    {Object.keys(Method).map(x => 
                        <option key={x} value={x}>{x}</option>
                    )}
                </select>
                <VariableInput
                    placeholder="URL"
                    onChange={onUrlChanged}
                    value={endpoint?.url ?? ""}
                    style={{flexGrow:1}}
                />
                <button onClick={onSendButtonClicked} disabled={loading}>Send</button>
            </div>

            <TabsComponent value={currentTab} tabs={tabs} onTabSelected={onTabSelected}></TabsComponent>
            {currentTab == "Headers"       && <HeadersComponent/>}
            {currentTab == "Authorization" && <AuthorizationComponent/> }
            {currentTab == "Body" && <textarea style={{
                        width:'100%',
                        padding:'0',
                        minHeight:'200px', 
                        resize:'none'
                    }} onChange={onBodyChanged} value={endpoint.body}/> }
            {currentTab == "Scripts" && <ScriptsComponent/>}

                    
            <div>
                <textarea
                    placeholder="Response"
                    disabled 
                    value={loading ? "Loading..." : response?.body ?? ""}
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