import Button from './Button.jsx';

export default function Pagination({ page, totalPages, onChange }) {
    if (totalPages <= 1) return null;

    return (
        <nav className="pagination" aria-label="Страницы">
            <Button
                variant="secondary"
                disabled={page === 1}
                onClick={() => onChange(page - 1)}
                aria-label="Предыдущая страница"
            >
                Назад
            </Button>

            {Array.from({ length: totalPages }, (_, index) => {
                const number = index + 1;

                return (
                    <Button
                        key={number}
                        variant={page === number ? 'primary' : 'secondary'}
                        onClick={() => onChange(number)}
                        aria-current={page === number ? 'page' : undefined}
                    >
                        {number}
                    </Button>
                );
            })}

            <Button
                variant="secondary"
                disabled={page === totalPages}
                onClick={() => onChange(page + 1)}
                aria-label="Следующая страница"
            >
                Далее
            </Button>
        </nav>
    );
}
