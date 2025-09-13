import { ChangeEvent, useMemo, useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "state/store";
import { editCurrentTab, performHttpRequest, selectCurrentTab } from "state/slices";
import Method from "constants/method";
import VariableInput from "components/requester/variable-input/variable-input";
import TabsComponent from "components/shared/tabs/tabs.component";
import ScriptsComponent from "components/requester/endpoint/endpoint-scripts/scripts.component";
import HeadersComponent from "./headers/headers.component";
import AuthorizationComponent from "./authorization/authorization.component";
import BodyComponent from "./body/body.component";
import ResponseComponent from "./response/response.component";
import ResizableComponent from "../resizable/resizable.component";

const EndpointComponent = () => {
    const {endpoint, loading} = useSelector(selectCurrentTab) ?? {}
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
    
    if(endpoint == null)
        return <div>No endpoint</div>

    return <>
        <div style={{background:'purple', flexGrow:1, display:'flex', flexDirection:'column'}}>
            {/* URL COMPONENT */}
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

                
            <ResizableComponent style={{ display:'flex', flexGrow:1, position:'relative'}}>
                {/* TABS */}
                <div style={{width:'50%', height:'100%', position:'relative', minWidth:'30%'}}>
                    <div style={{position:'absolute', inset:0, background:'grey', display:'flex', flexDirection:'column'}}>
                        <TabsComponent value={currentTab} tabs={tabs} onTabSelected={onTabSelected}/>
                        <div style={{position:'relative', flexGrow:1}}>
                            {currentTab == "Headers"       && <HeadersComponent/>}
                            {currentTab == "Authorization" && <AuthorizationComponent/> }
                            {currentTab == "Body" && <BodyComponent/> }
                            {currentTab == "Scripts" && <ScriptsComponent/>}
                        </div>
                    </div>
                </div>

                {/* RESPONSE */}
                <div style={{width:'50%', height:'100%', position:'relative', minWidth:'30%'}}>
                    <div style={{position:'absolute', inset:0, background:'pink'}}>
                        <ResponseComponent />
                    </div>
                </div>
                
            </ResizableComponent>

        </div>
    </>
}

export default EndpointComponent;