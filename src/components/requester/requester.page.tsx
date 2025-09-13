import { useDispatch } from "react-redux";
import CollectionsComponent from "./collections/collections.component";
import EndpointComponent from "./endpoint/endpoint.component";
import styles from "./requester.module.scss"
import EndpointTabsComponent from "./endpoint-tabs/endpoint-tabs.component";
import { getCollections, getVariables, saveCurrentEndpoint } from "state/slices";
import { AppDispatch } from "state/store";
import { useEffect } from "react";
import ResizableComponent from "./resizable/resizable.component";

const RequesterPage = () => {
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        dispatch(getCollections())
        dispatch(getVariables())
        window.addEventListener("keydown", (e) => {
            if (e.ctrlKey && e.key.toLowerCase() == "s")
                dispatch(saveCurrentEndpoint())
        })
    },[])

    return <>
        <ResizableComponent className={styles.requesterPage}>
            <div style={{width:'20%', height:'100%', minWidth: 200}}>
                <CollectionsComponent/>
            </div>
            <div style={{width:'80%', position:"relative", background:'red', minWidth: '60%'}}>
                <div style={{position:"absolute", right:0, left:0, bottom:0, top: 0, display:'flex', flexDirection:'column'}}>
                    <EndpointTabsComponent/>
                    <EndpointComponent/>
                </div>
            </div>
        </ResizableComponent>
    </>
}

export default RequesterPage;