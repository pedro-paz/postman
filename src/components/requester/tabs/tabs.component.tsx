import Endpoint from "models/requester/endpoint";
import { useDispatch, useSelector } from "react-redux";
import { closeEndpoint, openEndpoint } from "state/slices";
import { RootState } from "state/store";

const TabsComponent = () => {
    const endpoints = useSelector<RootState>(x => x.endpoint.endpointTabs) as {collectionId: string, endpoint: Endpoint}[]
    const dispatch = useDispatch()

    const onTabClicked = (collectionId: string, endpoint: Endpoint) => {
        dispatch(openEndpoint({collectionId, endpoint}))
    }

    const onCloseTabClicked = (event: React.MouseEvent<HTMLButtonElement>, endpoint:Endpoint) => {
        event.stopPropagation()
        dispatch(closeEndpoint(endpoint))
    }

    return <>
        <div style={{display:'flex'}}>
            {endpoints?.map(({endpoint, collectionId}) => 
                <div style={{display:"flex", flexWrap:"nowrap"}} key={endpoint.id} onClick={() => onTabClicked(collectionId, endpoint)}>
                    <span style={{whiteSpace:"nowrap"}}>{endpoint.name}</span>
                    <button onClick={(e) => onCloseTabClicked(e, endpoint)}>x</button>
                </div>
            )}
        </div>
    </>
}

export default TabsComponent;