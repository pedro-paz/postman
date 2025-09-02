import { ChangeEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { editCurrentTab, selectCurrentTab } from "state/slices";
import { AppDispatch } from "state/store";

const ScriptsComponent = () => {
    const {endpoint} = useSelector(selectCurrentTab) ?? {}
    const dispatch = useDispatch<AppDispatch>();


    const onScriptChanged = (event: ChangeEvent<HTMLTextAreaElement>) => {
        const script = event.currentTarget.value;
        dispatch(editCurrentTab({...endpoint, script }))
    }


    return <>
        <textarea
            onChange={onScriptChanged}
            style={{
                width:'100%',
                padding:'0',
                minHeight:'200px', 
                resize:'none'
            }}
        />
    </>
}

export default ScriptsComponent;