import { useEffect, useRef, useState } from "react";
import ReactAce from 'react-ace';
import { Ace } from "ace-builds";

import "ace-builds/src-noconflict/mode-json";
import "ace-builds/src-noconflict/theme-github"; 

interface EditorComponentProps{
    value: string;
    formatJson?: boolean;
    readOnly?: boolean;
    onChange?: (value: string) => void
}

const EditorComponent = ({ onChange, readOnly, value, formatJson }:EditorComponentProps) => {
    const editorRef = useRef<Ace.Editor>(null)
    const [formatted, setFormatted] = useState<string>(null)

    useEffect(() => {
        return () => {
            const editor = editorRef.current;
            editor?.destroy();
            editorRef.current = null;
        }
    },[])

    useEffect(() => {
        const editor = editorRef.current;
        if (!editor) return;
        editor.getSession().setUseWrapMode(true);
    },[editorRef.current])

    useEffect(() => {
    if (value && formatJson) {
        try{
            const parsedJson = JSON.parse(value);
            setFormatted(JSON.stringify(parsedJson, null, 2))
        }
        catch(e){
            setFormatted(value)
        }
    }
    }, [editorRef.current, value]);

    const onEditorLoaded = (editor:Ace.Editor) => {
        editorRef.current = editor;
    }

    return < >
        <ReactAce 
            mode="json" 
            theme="github"         
            onLoad={onEditorLoaded}
            onChange={onChange}
            readOnly={readOnly}
            value={formatJson ? formatted : value}
            editorProps={{$blockScrolling: true}}
            setOptions={{
                useWorker: false
            }}
        />
    </>
}

export default EditorComponent;

