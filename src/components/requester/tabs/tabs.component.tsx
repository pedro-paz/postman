import Endpoint from "models/requester/endpoint";
import { useDispatch, useSelector } from "react-redux";
import { closeEndpoint, openEndpoint } from "state/slices";
import { RootState } from "state/store";

const TabsComponent = () => {
    const endpoints = useSelector<RootState>(x => x.endpoint.endpointTabs) as Endpoint[]
    const dispatch = useDispatch()

    const onTabClicked = (endpoint: Endpoint) => {
        dispatch(openEndpoint(endpoint))
    }

    const onCloseTabClicked = (event: React.MouseEvent<HTMLButtonElement>, endpoint:Endpoint) => {
        event.stopPropagation()
        dispatch(closeEndpoint(endpoint))
    }

    return <>
        <div style={{display:'flex'}}>
            {endpoints?.map(endpoint => 
                <div key={endpoint.id} onClick={() => onTabClicked(endpoint)}>
                    <span>{endpoint.name}</span>
                    <button onClick={(e) => onCloseTabClicked(e, endpoint)}>x</button>
                </div>
            )}
        </div>
    </>
}

export default TabsComponent;