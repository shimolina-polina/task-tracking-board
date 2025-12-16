import { createPortal } from "react-dom"
import { AddTask } from "../../../features/add-task/add-task"
import { forwardRef, useEffect, useRef, useState } from "react";

export const AddTaskDialog = forwardRef<HTMLButtonElement, {open: boolean, handleClose: () => void}>(({open, handleClose}, ref) => {
    const [position, setPosition] = useState<{top: number, right: number} | undefined>();
    const dialogRef = useRef<HTMLDivElement>(null);
    
    useEffect(() => {
        if (open && ref && typeof ref !== 'function') {
            const triggerElement = ref?.current;
            const dialogElement = dialogRef.current;

            if (triggerElement && dialogElement) {
                const triggerRect = triggerElement.getBoundingClientRect();
                const dialogRect = dialogElement.getBoundingClientRect();
                
                let top = triggerRect.bottom + window.scrollY + 8;
                let right = window.innerWidth - triggerRect.right;
                
                const viewportWidth = window.innerWidth;
                if (right + dialogRect.width > viewportWidth) {
                    right = Math.max(16, viewportWidth - dialogRect.width - 16);
                }
                
                const viewportHeight = window.innerHeight;
                if (top + dialogRect.height > viewportHeight + window.scrollY) {
                    top = triggerRect.top + window.scrollY - dialogRect.height - 8;
                }
                
                requestAnimationFrame(() => {
                    setPosition({ top, right });
                });
            }
        }
    }, [open, ref]);

    return (
        <>
            {open && createPortal(
                <div style={{position: 'fixed', top: position?.top ?? '1rem', right: position?.right ?? '1rem', zIndex: 1000}} ref={dialogRef}>
                    <AddTask handleClose={handleClose}/>
                </div>, 
            document.body)}
        </>
    )
})