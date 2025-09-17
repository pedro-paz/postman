import { useMemo, useRef } from "react";

interface Tab { 
    title:string;
    value?:string;
    pending?: boolean;
}

interface TabsProps {
    tabs: Tab[];
    value: string;
    onTabSelected: (value: string) => void
    onTabClosed?: (value: string) => void
    onOrderChanged?: (from:number, to:number) => void
}

const TabsComponent = (props: TabsProps) => {
    const {value, onTabClosed, onTabSelected, onOrderChanged} = props;
    const dragTab = useRef<{from: number, to?:number, tab:Tab, offset:{x:number, y:number}}>(null) 
    const tabs = useMemo(() => props.tabs.map(x => ({...x, value: x.value || x.title})),[props.tabs])
    
    const onClick = (current:Tab) => {
        onTabSelected(current.value)
    }

    const handleDragStart = (event:React.DragEvent<HTMLDivElement>, index:number) => {
        event.dataTransfer.setData('text/plain', index.toString());
    };

    const handleDragOver = (event:React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
    };

    const handleDrop = (event:React.DragEvent<HTMLDivElement>, dropIndex:number) => {
        event.preventDefault();
        const draggedIndex = parseInt(event.dataTransfer.getData('text/plain'));
        onOrderChanged(draggedIndex, dropIndex);
    };

    return <>
        <div style={{display:'flex', overflowX:"auto", position:'relative', zIndex: 5}}>  
            {tabs?.map((current, index) => 
                <div 
                    onDragStart={(e) => handleDragStart(e, index)}
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, index)} 
                    draggable={!!onOrderChanged} 
                    onClick={() => onClick(current)} 
                    key={current.value + current.pending} 
                    style={{opacity: dragTab.current?.tab.value == current.value ? 0.3 : 1, background:'red', width:170, display:"flex", flexWrap:"nowrap", fontWeight:"bold"}}
                >
                    <span 
                        style={{whiteSpace:"nowrap", flexGrow:1, overflow:"hidden", fontWeight: current.value == value ? "500" : "400"}}
                    >
                        {current.title} {current.pending && "*"}
                    </span>
                    {onTabClosed && <button onClick={(e) => {e.stopPropagation(); onTabClosed(current.value)}}>x</button>}
                </div>
            )}
        </div>
    </>
}

export default TabsComponent;