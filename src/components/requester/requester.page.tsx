import CollectionsComponent from "./collections/collections.component";
import EndpointComponent from "./endpoint/endpoint.component";
import styles from "./requester.module.scss"
import TabsComponent from "./tabs/tabs.component";

const RequesterPage = () => {
    console.log("here")
    return <div className={styles.requesterPage}>
        <CollectionsComponent/>
        <div>
            <TabsComponent/>
            <EndpointComponent/>
        </div>
    </div>
}

export default RequesterPage;