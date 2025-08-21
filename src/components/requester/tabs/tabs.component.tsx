import Endpoint from "models/requester/endpoint";
import { useDispatch, useSelector } from "react-redux";
import { closeTab, openTab } from "state/slices";
import { RootState } from "state/store";

const TabsComponent = () => {
    const tabs = useSelector<RootState>(x => x.endpoint.endpointTabs) as {collectionId: string, endpoint: Endpoint}[]
    const currentTab = useSelector<RootState>(x => x.endpoint.currentTab?.endpoint) as Endpoint
    const dispatch = useDispatch()

    const onTabClicked = (collectionId: string, endpoint: Endpoint) => {
        dispatch(openTab({collectionId, endpoint}))
    }

    const onCloseTabClicked = (event: React.MouseEvent<HTMLButtonElement>, endpoint:Endpoint) => {
        event.stopPropagation()
        dispatch(closeTab(endpoint))
    }

    return <>
        <div style={{display:'flex'}}>
            {tabs?.map(({endpoint, collectionId}) => 
                <div style={{display:"flex", flexWrap:"nowrap", fontWeight:"bold"}} key={endpoint.id} onClick={() => onTabClicked(collectionId, endpoint)}>
                    <span style={{whiteSpace:"nowrap", fontWeight: currentTab?.id == endpoint.id ? "500" : "400"}}>{endpoint.name}</span>
                    <button onClick={(e) => onCloseTabClicked(e, endpoint)}>x</button>
                </div>
            )}
        </div>
    </>
}

export default TabsComponent;