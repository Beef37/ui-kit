import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Button, Input, Form, Pagination, Modal, Router, Map } from './components';
import './App.css';

function Header() {
    return (
        <header className="header">
            <div className="header-content">
                <strong>React UI Kit</strong>
                <nav aria-label="Навигация">
                    <NavLink to="/" end>Компоненты</NavLink>
                    <NavLink to="/map">Карта</NavLink>
                </nav>
            </div>
        </header>
    );
}

function HomePage() {
    const [message, setMessage] = useState('Нажми на кнопку.');
    const [formData, setFormData] = useState(null);
    const [page, setPage] = useState(1);
    const [modalOpen, setModalOpen] = useState(false);

    const items = Array.from(
    { length: 150 },
    (_, index) => `Элемент ${index + 1}`
);
    const pageSize = 3;
    const visibleItems = items.slice((page - 1) * pageSize, page * pageSize);

    return (
        <>
            <h1>Компоненты</h1>
            <div className="grid">
                <section className="card">
                    <h2>Button</h2>
                    <div className="row">
                        <Button onClick={() => setMessage('Primary нажата')}>Primary</Button>
                        <Button variant="secondary" onClick={() => setMessage('Secondary нажата')}>Secondary</Button>
                        <Button variant="daunger" onClick={() => setMessage('Зря')}>Не делай этого</Button>
                    </div>
                    <p className="note" role="status">{message}</p>
                </section>

                <section className="card">
                    <h2>Modal</h2>
                    <Button onClick={() => setModalOpen(true)}>Открыть окно</Button>
                    <Modal
                        open={modalOpen}
                        onClose={() => setModalOpen(false)}
                        title="Модальное окно"
                    >
                        <p>Подтвердить.</p>
                        <Button onClick={() => setModalOpen(false)}>Подтверждаю</Button>
                    </Modal>
                </section>

                <section className="card">
                    <h2>Form / Input</h2>
                    <Form onSubmit={setFormData}>
                        <Input label="Имя" name="name" placeholder="Введите имя" required />
                        <Input label="Телефон" name="phone" placeholder="Введите номер телефона"/>
                        <Input label="Email" name="email" type="email" required placeholder="example@mail.ru" />
                        <Button type="submit">Отправить</Button>
                    </Form>
                    {formData && (
                        <p className="note" role="status">
                            Данные получены: {formData.name}, {formData.phone}, {formData.email}
                        </p>
                    )}
                </section>

                <section className="card">
                    <h2>Pagination</h2>
                    <ul className="item-list">
                        {visibleItems.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <Pagination
                        page={page}
                        totalPages={Math.ceil(items.length / pageSize)}
                        onChange={setPage}
                    />
                </section>
            </div>
        </>
    );
}

const mapCenter = [55.0302, 82.9204];
const mapMarkers = [
    { position: [55.0302, 82.9204], title: 'Отметка №1' },
    { position: [55.027, 82.897], title: 'Отметка №2' },
];

function MapPage() {
    return (
        <>
            <h1>Map</h1>
            <section className="card">
                <h2>Яндекс Карта</h2>
                <Map center={mapCenter}
                 markers={mapMarkers}
                  zoom={12} />
            </section>
        </>
    );
}

export default function App() {
    const routes = [
        { path: '/', element: <HomePage /> },
        { path: '/map', element: <MapPage /> },
    ];

    return (
        <Router routes={routes}>
            <Header />
        </Router>
    );
}
