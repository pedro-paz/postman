import { useMemo } from "react";

interface TabsProps {
    tabs: {title:string, value?:string, pending?: boolean}[];
    value: string;
    onTabSelected: (value: string) => void
    onTabClosed?: (value: string) => void
}

const TabsComponent = (props: TabsProps) => {
    const {value, onTabClosed, onTabSelected} = props;
    const tabs = useMemo(() => props.tabs.map(x => ({...x, value: x.value || x.title})), [props.tabs])
    
    return <>
        <div style={{display:'flex', overflowX:"auto"}}>  
            {tabs?.map((current) => 
                <div onClick={() => onTabSelected(current.value)} key={current.value + current.pending} style={{width:170, display:"flex", flexWrap:"nowrap", fontWeight:"bold"}}>
                    <span style={{whiteSpace:"nowrap", flexGrow:1, overflow:"hidden", fontWeight: current.value == value ? "500" : "400"}}>
                        {current.title} {current.pending && "*"}
                    </span>
                    {onTabClosed && <button onClick={(e) => {e.stopPropagation(); onTabClosed(current.value)}}>x</button>}
                </div>
            )}
        </div>
    </>
}

export default TabsComponent;