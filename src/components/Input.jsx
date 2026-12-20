import './Input.css';

import { useId } from 'react';

export default function Input({ label, error, id, ...props }) {
    const generatedId = useId();
    const inputId = id || generatedId;

    return (
        <div className="field">
            <label htmlFor={inputId}>{label}</label>
            <input
                {...props}
                id={inputId}
                className={error ? 'input input-error' : 'input'}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? `${inputId}-error` : undefined}
            />

            {error && <small id={`${inputId}-error`} className="error">{error}</small>}
        </div>
    );
}
