import './Form.css';

export default function Form({ children, onSubmit }) {
    function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const data = Object.fromEntries(formData);

        onSubmit?.(data);
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            {children}
        </form>
    );
}
