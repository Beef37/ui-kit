import { useEffect, useRef, useState } from 'react';
import './Map.css';

const defaultCenter = [55.0302, 82.9204];
const emptyMarkers = [];


let apiPromise;

function loadYandexMaps(apiKey) {
    if (!apiPromise) {
        apiPromise = new Promise((resolve, reject) => {
            const script = document.createElement('script');

            script.src = 'https://api-maps.yandex.ru/2.1/?lang=ru_RU&apikey='
                + encodeURIComponent(apiKey);
            script.async = true;

            script.onload = () => {
                if (window.ymaps) {
                    window.ymaps.ready(resolve, reject);
                } else {
                    reject(new Error('API не загрузился'));
                }
            };

            script.onerror = () => reject(new Error('Ошибка загрузки API'));

            document.head.appendChild(script);
        });
    }

    return apiPromise;
}


function escapeHtml(text) {
    const element = document.createElement('span');
    element.textContent = text;
    return element.innerHTML;
}

export default function Map({
    center = defaultCenter,
    zoom = 12,
    markers = emptyMarkers,
    height = 400,
    apiKey = import.meta.env.VITE_YANDEX_MAPS_KEY,
}) {
    const mapRef = useRef(null);
    const [status, setStatus] = useState('Загрузка карты…');

    useEffect(() => {
        if (!apiKey) return;

        let map;
        let cancelled = false;

        setStatus('Загрузка карты…');

        loadYandexMaps(apiKey)
            .then((ymaps) => {
                if (cancelled) return;

                map = new ymaps.Map(mapRef.current, {
                    center,
                    zoom,
                });

                markers.forEach((marker) => {
                    const placemark = new ymaps.Placemark(
                        marker.position,
                        { balloonContent: escapeHtml(marker.title || 'Метка') },
                    );

                    map.geoObjects.add(placemark);
                });

                setStatus('');
            })
            .catch(() => {
                if (!cancelled) {
                    setStatus('Не удалось загрузить карту. Проверь интернет и API-ключ.');
                }
            });


        return () => {
            cancelled = true;
            if (map) map.destroy();
        };
    }, [apiKey, center, zoom, markers]);

    if (!apiKey) {
        return (
            <div className="map-placeholder">
                <p>Для отображения Яндекс Карты нужен API-ключ.</p>
                <p>Добавь VITE_YANDEX_MAPS_KEY в файл .env и перезапусти Vite.</p>
            </div>
        );
    }

    return (
        <div>
            {status && <p role="status">{status}</p>}
            <div
                ref={mapRef}
                className="map"
                style={{ height }}
                aria-label="Яндекс Карта"
            />
        </div>
    );
}
