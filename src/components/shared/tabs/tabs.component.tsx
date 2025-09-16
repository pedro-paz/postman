import { createPortal } from "react-dom";
import { cloneElement, useMemo, useEffect, MouseEvent, useState, useRef } from "react";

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
    const [dragging, setDragging] = useState<{x:number, y:number}>(null)
    const dragTab = useRef<{from: number, to?:number, tab:Tab, offset:{x:number, y:number}}>(null) 

    useEffect(() => {
        if (onOrderChanged){
            document.addEventListener("mousemove", (event) => {
                if (!dragTab.current) return;
                setDragging({
                    x:event.clientX - dragTab.current.offset.x,
                    y:event.clientY - dragTab.current.offset.y
                })
            })
            

            document.addEventListener("mouseup", () => {
                if (!dragTab.current) return;
                if (dragTab.current.to != null && dragTab.current.from != dragTab.current.to)
                    onOrderChanged?.(dragTab.current.from, dragTab.current.to) 
                dragTab.current = null;
                setDragging(null);
                
            })
        }
    },[])

    const onMouseDown = (event: MouseEvent<HTMLDivElement>, tab: Tab, index:number) => {
        const target = event.target as HTMLElement;
        if (target?.tagName?.match(/BUTTON/i)) return;

        const {left, top} = event.currentTarget.getBoundingClientRect();
        dragTab.current = {from:index, tab, offset: {x: event.clientX - left, y: event.clientY - top}};
        
        event.preventDefault()
    }

    const onMouseUp = (current:Tab) => {
        onTabSelected(current.value)
    }

    const onMouseOver = (index:number) => {
        if (dragTab.current)
            dragTab.current.to = index;
    }

    const tabs = useMemo(() => props.tabs.map(x => ({...x, value: x.value || x.title}))?.map((current, index) => {
        return <div onMouseOver={() => onMouseOver(index)} onMouseDown={(e) => onMouseDown(e, current, index)} onMouseUp={() => onMouseUp(current)} key={current.value + current.pending} style={{opacity: dragTab.current?.tab.value == current.value ? 0.3 : 1, background:'red', width:170, display:"flex", flexWrap:"nowrap", fontWeight:"bold"}}>
            <span style={{whiteSpace:"nowrap", flexGrow:1, overflow:"hidden", fontWeight: current.value == value ? "500" : "400"}}>
                {current.title} {current.pending && "*"}
            </span>
            {onTabClosed && <button onClick={(e) => {e.stopPropagation(); onTabClosed(current.value)}}>x</button>}
        </div>
    }),[props.tabs, dragTab.current, value])
    
    return <>
        <div style={{display:'flex', overflowX:"auto", position:'relative', zIndex: 5}}>  
            {tabs}
        </div>
        {dragging && createPortal(
            <>
                <div 
                    style={{
                        position:'absolute',
                        inset:0,
                        zIndex:4
                    }}
                />
                {cloneElement(
                    tabs[dragTab.current.from], 
                    {style:{
                        ...tabs[dragTab.current.from].props.style, 
                        position:'absolute',
                        left:dragging.x,
                        top:dragging.y,
                        height:'auto',
                        zIndex:5,
                        opacity:1,
                        pointerEvents: 'none'
                    }}
                )}
            </>,
            document.body
        )}
    </>
}

export default TabsComponent;