import './Pagination.css';

import Button from './Button.jsx';

function getPages(page, totalPages) {
    // Если страниц мало, отображаем все
    if (totalPages <= 7) {
        return Array.from(
            { length: totalPages },
            (_, index) => index + 1
        );
    }

    // Пользователь находится в начале
    if (page <= 4) {
        return [1, 2, 3, 4, 5, 'right', totalPages];
    }

    // Пользователь находится в конце
    if (page >= totalPages - 3) {
        return [
            1,
            'left',
            totalPages - 4,
            totalPages - 3,
            totalPages - 2,
            totalPages - 1,
            totalPages
        ];
    }

    // Пользователь находится в середине
    return [
        1,
        'left',
        page - 1,
        page,
        page + 1,
        'right',
        totalPages
    ];
}

export default function Pagination({ page, totalPages, onChange }) {
    if (totalPages <= 1) return null;

    const pages = getPages(page, totalPages);

    return (
        <nav className="pagination" aria-label="Страницы">
            <Button
                variant="secondary"
                disabled={page === 1}
                onClick={() => onChange(page - 1)}
                aria-label="Предыдущая страница"
            >
                ‹
            </Button>

            {pages.map(number => (
                typeof number === 'number' ? (
                    <Button
                        key={number}
                        variant={
                            page === number ? 'primary' : 'secondary'
                        }
                        onClick={() => onChange(number)}
                        aria-current={
                            page === number ? 'page' : undefined
                        }
                    >
                        {number}
                    </Button>
                ) : (
                    <span
                        key={number}
                        className="pagination-ellipsis"
                        aria-hidden="true"
                    >
                        …
                    </span>
                )
            ))}

            <Button
                variant="secondary"
                disabled={page === totalPages}
                onClick={() => onChange(page + 1)}
                aria-label="Следующая страница"
            >
                ›
            </Button>
        </nav>
    );
}