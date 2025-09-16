import TabsComponent from "components/shared/tabs/tabs.component";
import EndpointTab from "models/requester/tab";
import { useDispatch, useSelector } from "react-redux";
import { closeTab, selectCurrentTab, selectTab, switchTabs } from "state/slices";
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

    const onOrderChanged = (from:number, to: number) => {
        dispatch(switchTabs({from, to}))
    }

    return <>
        <TabsComponent 
            onOrderChanged={onOrderChanged}
            onTabSelected={(onTabSelected)}
            onTabClosed={onTabClosed}
            value={currentTab.endpoint?.id} 
            tabs={tabs.map(x => ({title: x.endpoint.name, value: x.endpoint.id, pending: x.isEdit}))}
        />
    
    </>
}

export default EndpointTabsComponent;