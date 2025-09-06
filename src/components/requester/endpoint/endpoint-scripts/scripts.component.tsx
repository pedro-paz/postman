import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { editCurrentTab, selectCurrentTab } from "state/slices";
import { AppDispatch } from "state/store";
import ReactAce from 'react-ace';
import { Ace } from "ace-builds";

const ScriptsComponent = () => {
    const {endpoint} = useSelector(selectCurrentTab) ?? {}
    const dispatch = useDispatch<AppDispatch>();
    const editorRef = useRef<Ace.Editor>(null)

    useEffect(() => {
        return () => {
            const editor = editorRef.current;
            editor.destroy();
            console.log(editor)
            editorRef.current = null;
        }
    },[])

    
    const onEditorLoaded = (editor:Ace.Editor) => {
        editorRef.current = editor;
    }

    const onScriptChanged = (script: string) => {
        dispatch(editCurrentTab({...endpoint, script }))
    }

    
    return <>
        <ReactAce 
            mode="json"
            onLoad={onEditorLoaded}
            value={endpoint?.script ?? ""}
            onChange={onScriptChanged}
            editorProps={{$blockScrolling: true}}
            name="UNIQUE_ID_OF_DIV"
            setOptions={{
                useWorker: false
            }}
        />
    </>
}

export default ScriptsComponent;