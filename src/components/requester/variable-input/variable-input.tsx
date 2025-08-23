import { KeyboardEvent, FocusEvent, CSSProperties, useRef, useState, useEffect, FormEvent, MouseEvent, ChangeEvent } from "react"
import s from "./styles.module.scss"
import { editVariables, selectCurrentTab } from "state/slices";
import { useDispatch, useSelector } from "react-redux";
import { createPortal } from "react-dom";
import { AppDispatch, RootState } from "state/store";
import Variable from "models/requester/variable";
interface VariableInputProps {
    value?: string, 
    style?:CSSProperties,
    placeholder?: string,  
    onChange?:(value: string) => void
}

const VariableInput = (props: VariableInputProps) => {
    const [tooltip, setTooltip] = useState<{variable: string, left:number, top:number}>(null);
    const [cursor, setCursor] = useState<{start:number, end:number}>(null);
    const {placeholder, value, style, onChange} = props;

    const changes = useRef<{text:string, selection:{start:number, end:number}}[]>([]);
    const variables = useSelector<RootState>(x => x.endpoint.variables) as Record<string, Variable>
    const dispatch = useDispatch<AppDispatch>();
    const tab = useSelector(selectCurrentTab);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
      const input = ref.current;
      createTokens(ref.current)
      if (input) restoreSelection(input, cursor)
   }, [ref, cursor, value]);

    useEffect(() => {
        changes.current = []
    },[tab.endpoint.id])

    useEffect(() => {
        console.log("variables", variables);
        console.log("current", tooltip?.variable);
    },[variables, tooltip?.variable])

    const saveSelection = (containerEl:HTMLDivElement) => {
        const range = window.getSelection().getRangeAt(0);
        const preSelectionRange = range.cloneRange();
        preSelectionRange.selectNodeContents(containerEl);
        preSelectionRange.setEnd(range.startContainer, range.startOffset);
        const start = preSelectionRange.toString().length;

        return {
            start: start,
            end: start + range.toString().length
        };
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

    const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        const isUndo = e.key.toLowerCase() == "z" && e.ctrlKey;
        const isForward = e.key.toLowerCase() == "y" && e.ctrlKey;

        if (isUndo){
            changes.current.pop()
            const lastChange = changes.current[changes.current.length - 1];
            if (lastChange){
                setCursor(lastChange.selection);
                onChange(lastChange.text)
            }
            else{
                setCursor({start:0, end:0})
                onChange("")
            }
        }

        if (isForward){
            //TODO IMPLEMENT FORWARD
        }

    } 

    const onInput = (e: FormEvent<HTMLDivElement>) => {
        const element = e.currentTarget;
        const text = element.innerText;
        if (value == text) return;
        const selection = saveSelection(element);
        changes.current.push({text, selection})  
        setCursor(selection);
        value != text && onChange && onChange(text);
        createTokens(element)
    } 

    const onFocusOut = (e: FocusEvent<HTMLDivElement>) => {
        const element = e.currentTarget;
        if (element.innerText.trim() == "")
            element.innerHTML = ""
    }

    const createTokens = (element: HTMLDivElement) => {
        if(!element) return false;
        const text = element.innerText;
        const tokens = text.match(/{{[^{}]+}}|({{[^{])|([{}])|([^{}\s]+|[\s]+)/g)
        if (!tokens?.length) return false;
        element.innerHTML = tokens.map(x => x.match(/{{.+}}/) 
            ?  `<span class="${s.tag} ${variables[getVarName(x)]?.value ? s.y : s.n}">${x} </span>` 
            : x
        ).join("");
        return true
    }

    const getVarName = (value:string) => {
        return value.replace(/[{}]/g,'')
    }

    const onMouseOver = (event: MouseEvent) => {
        const target = event.target as HTMLSpanElement;
        if (target?.tagName?.toUpperCase() != "SPAN") return;
        const {left, top, height} = target.getBoundingClientRect();
        const variable = getVarName(target.textContent);
        setTooltip({variable, left, top: top + height})  //TODO FIX MULTIPLE STATE CHANGES
    }

    const onMouseLeave = () => {
        setTooltip(null);
    }

    const onVariableChange = (event: ChangeEvent<HTMLInputElement>) => {
        const name = tooltip.variable;
        const value = event.currentTarget.value;
        dispatch(editVariables({name, value}))
    }

    return <>
        <div 
            contentEditable
            {...{placeholder, style}} 
            dangerouslySetInnerHTML={{__html: value}}
            ref={(element) => {ref.current = element; createTokens(element)}}
            className={s.variableInput}  
            onKeyDown={onKeyDown}
            onMouseOver={onMouseOver}
            onInput={onInput}
            onBlur={onFocusOut}>
        </div>
        {tooltip && createPortal(
            <div onMouseLeave={onMouseLeave} style={{position:"absolute", zIndex:10, height: "auto", padding: 10, background: "green", top: tooltip?.top, left: tooltip?.left}}>
                <input value={variables[tooltip.variable]?.value.trim() ?? ""} placeholder="Variable" onChange={onVariableChange}/>
            </div>,
            document.body
        )}
      
    </>
}

export default VariableInput