import CollectionsComponent from "./collections/collections.component";
import EndpointComponent from "./endpoint/endpoint.component";
import styles from "./requester.module.scss"

const RequesterPage = () => {
    console.log("here")
    return <div className={styles.requesterPage}>
        <CollectionsComponent/>
        <EndpointComponent/>
    </div>
}

export default RequesterPage;