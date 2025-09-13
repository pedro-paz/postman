import { Children, cloneElement, CSSProperties, ReactElement, useMemo, useRef, useState } from "react";
import Utils from "utils";

interface ResizableComponentProps{
    children: ReactElement<{style:CSSProperties}>[],
    style?:CSSProperties,
    className?: string,
}

const ResizableComponent = ({ className, children, style }: ResizableComponentProps) => {
    const resizing = useRef(false);
    const [resize, setResize] = useState<number>(null);
    const id = useMemo(() => Utils.CreateId(), [])

    const onMouseDown = (event:React.MouseEvent) => {
        const element = event.target as HTMLElement;
        if (element?.className == `drag${id}`){
            resizing.current = true;
        }
    }

    const onMouseCapture = (event:React.MouseEvent) => {
        if (resizing.current){
            const parent = event.currentTarget;
            const position = event.clientX;
            const left  = Math.floor(parent.getBoundingClientRect().left);
            const right = Math.round(parent.clientWidth) + left;
            setResize(Math.round(((position - left) * 100) / (right - left)));
        }
    }

    const onMouseUp = () => {
        resizing.current = false
    }

    const onMouseLeave = () => {
        resizing.current = false
    }

    if (Children.count(children) != 2)
        throw "ResizableComponent need to have exactly 2 child elements"

    return <>
        <div 
            style={{display:'flex', ...style}} 
            className={className}
            onMouseLeave={onMouseLeave}
            onMouseUp={onMouseUp} 
            onMouseMoveCapture={onMouseCapture} 
            onMouseDown={onMouseDown} >
             {Children.map(children, (child, index) => {       
                return <>
                    {cloneElement(child,
                        {style:{
                            ...child.props.style, 
                            width:resize ? `${(index == 0 ? resize : (100 - resize))}%` : child.props.style?.width
                        }}
                    )}
                    {
                        index != Children.count(children) - 1 && 
                        <div 
                            className={`drag${id}`} 
                            style={{
                                width:'6px', 
                                cursor:'e-resize', 
                                height:'100%', 
                                background:'black'
                            }}
                        />
                    }
                </>;
              })}
        </div>
    </>
}

export default ResizableComponent;