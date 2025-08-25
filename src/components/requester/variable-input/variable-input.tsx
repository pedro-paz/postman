import { FocusEvent, CSSProperties, useRef, useState, useEffect, FormEvent, MouseEvent, KeyboardEvent} from "react"
import s from "./styles.module.scss"
import { editVariables } from "state/slices";
import { useDispatch, useSelector } from "react-redux";
import { createPortal } from "react-dom";
import { AppDispatch, RootState } from "state/store";
import Variable from "models/requester/variable";

interface VariableInputProps {
    value?: string, 
    style?:CSSProperties,
    placeholder?: string,  
    onChange?:(value: string) => void
    onKeyUp?:(e: KeyboardEvent<HTMLDivElement>) => void
}

const VariableInput = (props: VariableInputProps) => {
    const [tooltip, setTooltip] = useState<{left:number, top:number}>(null);
    const [variable, setVariable] = useState<Variable>();
    const {placeholder, value, style, onChange, onKeyUp} = props;

    const variables = useSelector<RootState>(x => x.endpoint.variables) as Record<string, Variable>
    const dispatch = useDispatch<AppDispatch>();
    const inputRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onMouseOver = (e: globalThis.MouseEvent) => {
            const target = e.target as HTMLElement
            if (!target.closest) return;
            if (!target.closest(".variable-tooltip") && !target.closest(".variable-tag"))
                setTooltip(null)
                return;
            
        }
        window.addEventListener("mouseover", onMouseOver)
        return () => window.removeEventListener("mouseover", onMouseOver)
    },[])

    useEffect(() => {
        const input = inputRef.current;
        const selection = saveSelection(input)
        input.innerHTML = value;
        const tokensCreated = createTokens(input)
        tokensCreated && restoreSelection(input, selection)
    },[value])

    useEffect(() => {
        !tooltip && variable && editVariable()
    },[tooltip])

    useEffect(() => {
        if (!variable) return;
        const isInputFocused = document.activeElement == inputRef.current;
        const selection = saveSelection(inputRef.current)
        createTokens(inputRef.current)
        isInputFocused && restoreSelection(inputRef.current, selection)
    },[variable])


    useEffect(() => {
        const isInputFocused = document.activeElement == inputRef.current;
        const selection = saveSelection(inputRef.current)
        createTokens(inputRef.current)
        isInputFocused && restoreSelection(inputRef.current, selection)
    },[variables])
    
    const saveSelection = (containerEl:HTMLDivElement) => {
        try{
            const range = window.getSelection().getRangeAt(0)
            const preSelectionRange = range.cloneRange();
            preSelectionRange.selectNodeContents(containerEl);
            preSelectionRange.setEnd(range.startContainer, range.startOffset);
            const start = preSelectionRange.toString().length;

            return {
                start: start,
                end: start + range.toString().length
            };
        }
        catch(e){
            return {
                start: 0,
                end: 0
            };
        }
    };

    const restoreSelection = (containerEl:HTMLDivElement, savedSel: {start: number, end: number}) => {
        if (!savedSel) return;
        let charIndex = 0
        const range = document.createRange();
        range.setStart(containerEl, 0);
        range.collapse(true);
        const nodeStack = [containerEl] as ChildNode[]
        let node = null;
        let foundStart = false;
        let stop = false;

        while (!stop && (node = nodeStack.pop())) {
            if (node.nodeType == 3) {
                const nextCharIndex = charIndex + node.textContent?.length;
                if (!foundStart && savedSel.start >= charIndex && savedSel.start <= nextCharIndex) {
                    range.setStart(node, savedSel.start - charIndex);
                    foundStart = true;
                }
                if (foundStart && savedSel.end >= charIndex && savedSel.end <= nextCharIndex) {
                    range.setEnd(node, savedSel.end - charIndex);
                    stop = true;
                }
                charIndex = nextCharIndex;
            } else {
                let i = node.childNodes.length;
                while (i--) {
                    nodeStack.push(node.childNodes[i]);
                }
            }
        }

        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
    }

    const onInput = (e: FormEvent<HTMLDivElement>) => {
        const element = e.currentTarget;
        const text = element.innerText;
        value != text && onChange && onChange(text);
    } 

    const onFocusOut = (e: FocusEvent<HTMLDivElement>) => {
        const element = e.currentTarget;
        if (element.innerText.trim() == "")
            element.innerHTML = ""
        setVariable(null)
    }

    const createTokens = (element: HTMLDivElement) => {
        if(!element) return false;
        const text = element.innerText;
        const tokens = text.match(/{{[^{}]+}}|({{[^{])|([{}])|([^{}\s]+|[\s]+)/g)
        if (!tokens?.length) return false;
        const getVariable = (varName: string) => 
            variable && variable.name == varName ? variable : variables[varName]
        
        element.innerHTML = tokens.map(x => x.match(/{{.+}}/) 
            ? `<span class="variable-tag ${s.tag} ${getVariable(getVarName(x))?.value ? s.y : s.n}">${x}</span>` 
            : x
        ).join("");
        return true
    }

    const getVarName = (value:string) => {
        return value.replace(/[{}]/g,'')
    }

    const onMouseOver = (event: MouseEvent) => {
        if (tooltip) return;
        const target = event.target as HTMLSpanElement;
        if (target?.tagName?.toUpperCase() != "SPAN") return;
        const {left, top, height} = target.getBoundingClientRect();
        const name = getVarName(target.textContent);
        const value = variables[name]?.value ?? "";
        setTooltip({left, top: top + height});
        setVariable({name, value})
    }

    const editVariable = () => {
        if (!variable) return;
        dispatch(editVariables(variable))
        setVariable(null)
    }

    return <>
        <div 
            {...{placeholder}}
            ref={inputRef}
            contentEditable={true}
            style={style}
            className={s.variableInput}  
            onKeyUp={onKeyUp}
            onMouseOver={onMouseOver}
            onBlur={onFocusOut}
            onInput={onInput}>
            
        </div>
        {variable && tooltip && createPortal(
            <div 
                className="variable-tooltip" style={{position:"absolute", zIndex:10, height: "auto", padding: 10, background: "green", top: tooltip?.top, left: tooltip?.left}}>
                <input 
                    value={variable.value} 
                    placeholder="Variable" 
                    onChange={e => setVariable({...variable, value: e.currentTarget.value})}
                    onBlur={editVariable}
                />
            </div>,
            document.body
        )}
      
    </>
}

export default VariableInput