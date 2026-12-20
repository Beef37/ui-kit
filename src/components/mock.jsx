import {useId, useState} from 'react';
import './mock.css';
import './Input.css';

export function Select({label, options = [], ...props}) {
    const id = useId()

    return (
        <div className='field'>
            {label && <label htmlFor={id}>{label}</label>}

            <select {...props} id={id} className='input ui-select'>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    )
}

export function Card({ children, className = '', ...props }) {
    return (
        <article className={`card${className}`} {...props}>
            {children}
        </article>
    )
}

export function Avatar({ src, name = '', size = 96}) {
    const [failedSrc, serFailedSrc] = useState(null)

    const initials = name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(word => word[0])
        .join('')
        .toUpperCase()

    return (
        <div className='avatar' style={{width: size, height: size}}>
            {src && failedSrc !== src ? (
                <img src={src} alt={name} onError={() => serFailedSrc(src)}
                />
            ) : (
                <span>{initials || '?'}</span>
            )}
        </div>
    )
}

export function Skeleton({ width = '100%', height = 16}) {
    return (
        <div
        className='skeleton'
        style={{width, height}}
        aria-hidden='true'
        />
    )
}

export function EmptyState({
    title = 'Ничего не найдено',
    description
}) {
    return (
        <div className='empty-state' role='status'>
            <h3>{title}</h3>
            description && <p>{description}</p>
        </div>
    )
}