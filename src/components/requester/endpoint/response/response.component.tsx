import { useSelector } from "react-redux";
import { selectCurrentTab } from "state/slices";
import EditorComponent from "../editor/editor.component";

const ResponseComponent = () => {
    const {response} = useSelector(selectCurrentTab) ?? {}

    return < >
        <EditorComponent 
            value={response?.body ?? ""}
            formatJson
            readOnly
        />
    </>
}

export default ResponseComponent;

