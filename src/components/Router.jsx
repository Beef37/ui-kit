import { BrowserRouter, Routes, Route } from 'react-router-dom';

export default function Router({ routes, children }) {
    return (
        <BrowserRouter>
            {children}

            <main className="container">
                <Routes>
                    {routes.map(({ path, element }) => (
                        <Route key={path} path={path} element={element} />
                    ))}
                    <Route path="*" element={<h2>Страница не найдена</h2>} />
                </Routes>
            </main>
        </BrowserRouter>
    );
}
