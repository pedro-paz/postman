import { ChangeEvent, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { editCurrentTab, selectCurrentTab } from "state/slices";
import { AppDispatch } from "state/store";
import AceEditor, { IAceOptions} from 'react-ace';

import "ace-builds/src-noconflict/mode-json";
import "ace-builds/src-noconflict/theme-github";
import "ace-builds/src-noconflict/ext-language_tools";

const ScriptsComponent = () => {
    const {endpoint} = useSelector(selectCurrentTab) ?? {}
    const dispatch = useDispatch<AppDispatch>();
    const aceEditor = useRef<AceEditor>(null);




    const onScriptChanged = (script: string) => {
        dispatch(editCurrentTab({...endpoint, script }))
    }

    
    return <>
        <AceEditor 
            mode="json"
            value={endpoint?.script ?? ""}
            editorProps={{$blockScrolling: true}}
            name="UNIQUE_ID_OF_DIV"
            setOptions={{
                useWorker: false // <<----- USE THIS OPTION TO DISABLE THE SYNTAX CHECKER
            }}
        />
    </>
}

export default ScriptsComponent;