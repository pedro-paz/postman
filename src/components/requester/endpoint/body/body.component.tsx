import { useDispatch, useSelector } from "react-redux";
import { editCurrentTab, selectCurrentTab } from "state/slices";
import { AppDispatch } from "state/store";
import EditorComponent from "../editor/editor.component";

const BodyComponent = () => {
    const {endpoint} = useSelector(selectCurrentTab) ?? {}
    const dispatch = useDispatch<AppDispatch>();


    const onBodyChanged = (body:string) => {
        dispatch(editCurrentTab({...endpoint, body}))
    }
    
    return <>
        <EditorComponent 
            onChange={onBodyChanged}
            value={endpoint?.body ?? ""}
        />
    </>
}

export default BodyComponent;

