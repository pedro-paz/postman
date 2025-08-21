import { useDispatch } from "react-redux";
import CollectionsComponent from "./collections/collections.component";
import EndpointComponent from "./endpoint/endpoint.component";
import styles from "./requester.module.scss"
import TabsComponent from "./tabs/tabs.component";
import { getCollections } from "state/slices";
import { AppDispatch } from "state/store";
import { useEffect } from "react";

const RequesterPage = () => {
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        dispatch(getCollections())
    },[])

    return <div className={styles.requesterPage}>
        <CollectionsComponent/>
        <div>
            <TabsComponent/>
            <EndpointComponent/>
        </div>
    </div>
}

export default RequesterPage;