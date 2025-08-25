import TabsComponent from "components/shared/tabs/tabs.component";
import EndpointTab from "models/requester/tab";
import { useDispatch, useSelector } from "react-redux";
import { closeTab, selectCurrentTab, selectTab } from "state/slices";
import { RootState } from "state/store";

const EndpointTabsComponent = () => {
    const tabs = useSelector<RootState>(x => x.endpoint.tabs) as EndpointTab[]
    const currentTab = useSelector(selectCurrentTab) ?? {} as EndpointTab
    const dispatch = useDispatch()

    const onTabSelected = (endpointId: string) => {
        dispatch(selectTab(endpointId))
    }

    const onTabClosed = (endpointId: string) => {
        dispatch(closeTab(endpointId))
    }

    return <>
        <TabsComponent 
            onTabSelected={(onTabSelected)}
            onTabClosed={onTabClosed}
            value={currentTab.endpoint?.id} 
            values={tabs.map(x => ({title: x.endpoint.name, value: x.endpoint.id, pending: x.isEdit}))}
        />
    
    </>
}

export default EndpointTabsComponent;