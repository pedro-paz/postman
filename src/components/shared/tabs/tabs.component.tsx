interface TabsProps {
    values: {title:string, value:string, pending?: boolean}[];
    value: string;
    onTabClosed?: (value: string) => void
    onTabSelected?: (value: string) => void
}

const TabsComponent = (props: TabsProps) => {
    const {values, value, onTabClosed, onTabSelected} = props;
    return <>
        <div style={{display:'flex', overflowX:"auto"}}>  
            {values?.map((current) => 
                <div key={current.value + current.pending} style={{width:170, display:"flex", flexWrap:"nowrap", fontWeight:"bold"}}  onClick={() => onTabSelected(current.value)}>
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