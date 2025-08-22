import Endpoint from "models/requester/endpoint";
import EndpointTab from "models/requester/tab";
import { useDispatch, useSelector } from "react-redux";
import { closeTab, openTab, selectCurrentTab } from "state/slices";
import { RootState } from "state/store";

const TabsComponent = () => {
    const tabs = useSelector<RootState>(x => x.endpoint.tabs) as EndpointTab[]
    const currentTab = useSelector(selectCurrentTab) ?? {} as EndpointTab
    const dispatch = useDispatch()

    const onTabClicked = (tab: EndpointTab) => {
        dispatch(openTab(tab))
    }

    const onCloseTabClicked = (event: React.MouseEvent<HTMLButtonElement>, endpoint:Endpoint) => {
        event.stopPropagation()
        dispatch(closeTab(endpoint))
    }

    return <>
        <div style={{display:'flex', overflowX:"auto"}}>  
            {tabs?.map((tab) => 
                <div key={tab.endpoint?.id} style={{width:170, display:"flex", flexWrap:"nowrap", fontWeight:"bold"}}  onClick={() => onTabClicked(tab)}>
                    <span style={{whiteSpace:"nowrap", flexGrow:1, overflow:"hidden", fontWeight: tab.endpoint?.id == currentTab.endpoint?.id ? "500" : "400"}}>
                        {tab?.endpoint?.name}
                        {tab.isEdit ? "*" : ""}
                    </span>
                    <button onClick={(e) => onCloseTabClicked(e, tab.endpoint)}>x</button>
                </div>
            )}
        </div>
    </>
}

export default TabsComponent;