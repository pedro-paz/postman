import Endpoint from "models/requester/endpoint";
import EndpointTab from "models/requester/tab";
import { useDispatch, useSelector } from "react-redux";
import { closeTab, openTab, selectCurrentTab } from "state/slices";
import { RootState } from "state/store";

const TabsComponent = () => {
    const tabs = useSelector<RootState>(x => x.endpoint.tabs) as {collectionId: string, endpoint: Endpoint}[]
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
        <div style={{display:'flex'}}>  
            {tabs?.map((tab) => 
                <div key={tab.endpoint?.id} style={{display:"flex", flexWrap:"nowrap", fontWeight:"bold"}}  onClick={() => onTabClicked(tab)}>
                    <span style={{whiteSpace:"nowrap", fontWeight: tab.endpoint?.id == currentTab.endpoint?.id ? "500" : "400"}}>
                        {tab?.endpoint?.name}
                    </span>
                    <button onClick={(e) => onCloseTabClicked(e, tab.endpoint)}>x</button>
                </div>
            )}
        </div>
    </>
}

export default TabsComponent;