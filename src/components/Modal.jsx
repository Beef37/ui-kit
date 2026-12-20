import { useEffect, useRef, useId } from 'react';
import Button from './Button.jsx';
import './Modal.css';

export default function Modal({ open, onClose, title, children }) {
    const dialogRef = useRef(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;

        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();

        return () => {
            if (dialog.open) dialog.close();
        };
    }, [open]);

    return (
        <dialog
            ref={dialogRef}
            className="modal"
            aria-labelledby={titleId}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}

        >
            <h2 id={titleId}>{title}</h2>
            <div className="modal-content">{children}</div>
            <Button variant="secondary" onClick={onClose}>Закрыть</Button>
        </dialog>
    );
}
