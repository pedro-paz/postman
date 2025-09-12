import { useDispatch, useSelector } from "react-redux";
import { editCurrentTab, selectCurrentTab } from "state/slices";
import { AppDispatch } from "state/store";
import EditorComponent from "../editor/editor.component";

const ScriptsComponent = () => {
    const {endpoint} = useSelector(selectCurrentTab) ?? {}
    const dispatch = useDispatch<AppDispatch>();

    const onScriptChanged = (script: string) => {
        dispatch(editCurrentTab({...endpoint, script }))
    }

    return <div style={{height:'100%', position:'relative'}}>
        <EditorComponent
            value={endpoint.script}
            onChange={onScriptChanged}
        />
    </div>
}

export default ScriptsComponent;