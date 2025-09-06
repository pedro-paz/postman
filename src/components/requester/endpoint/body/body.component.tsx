import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { editCurrentTab, selectCurrentTab } from "state/slices";
import ReactAce from 'react-ace';
import { Ace } from "ace-builds";
import { AppDispatch } from "state/store";

const BodyComponent = () => {
    const {endpoint} = useSelector(selectCurrentTab) ?? {}
    const editorRef = useRef<Ace.Editor>(null)
    const dispatch = useDispatch<AppDispatch>();


    useEffect(() => {
        return () => {
            const editor = editorRef.current;
            editor.destroy();
            editorRef.current = null;
        }
    },[])

    
    const onEditorLoaded = (editor:Ace.Editor) => {
        editorRef.current = editor;
    }

    
    const onBodyChanged = (body:string) => {
        dispatch(editCurrentTab({...endpoint, body}))
    }
    
    return <>
        <ReactAce 
            mode="json"
            onChange={onBodyChanged}
            onLoad={onEditorLoaded}
            value={endpoint?.body ?? ""}
            editorProps={{$blockScrolling: true}}
            setOptions={{
                useWorker: false
            }}
        />
    </>
}

export default BodyComponent;

