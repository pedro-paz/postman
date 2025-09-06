import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { selectCurrentTab } from "state/slices";
import ReactAce from 'react-ace';
import { Ace } from "ace-builds";

import "ace-builds/src-noconflict/mode-json";
import "ace-builds/src-noconflict/theme-github"; 

const ResponseComponent = () => {
    const {response} = useSelector(selectCurrentTab) ?? {}
    const editorRef = useRef<Ace.Editor>(null)
    const [formatted, setFormatted] = useState<string>(null)

    useEffect(() => {
        return () => {
            const editor = editorRef.current;
            editor.destroy();
            editorRef.current = null;
        }
    },[])

    useEffect(() => {
        const editor = editorRef.current;
        if (!editor) return;
        editor.getSession().setUseWrapMode(true);
    },[editorRef.current])

    useEffect(() => {
    if (response) {
        const parsedJson = JSON.parse(response.body);
        setFormatted(JSON.stringify(parsedJson, null, 2))
    }
    }, [editorRef.current, response]);

    
    const onEditorLoaded = (editor:Ace.Editor) => {
        editorRef.current = editor;
    }

    return <>
        <ReactAce 
            mode="json" 
            theme="github"         
            onLoad={onEditorLoaded}
            value={formatted}
            editorProps={{$blockScrolling: true}}
            setOptions={{
                useWorker: false
            }}
        />
    </>
}

export default ResponseComponent;

