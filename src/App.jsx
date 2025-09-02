import {
	Container,
	ThemeProvider,
	createTheme,
	CssBaseline,
	Typography,
} from '@mui/material';
import { useMemo, useState } from 'react';

import Header from './components/Header';
import SearchBar from './components/SearchBar';
import LanguageToggle from './components/LanguageToggle';
import ResetSearchButton from './components/ResetSearchButton';
import WeatherCard from './components/WeatherCard';

import { API_BASE, T } from './constants';
import { toFahrenheit } from './utils';

export default function App() {
	const [city, setCity] = useState('');
	const [error, setError] = useState({ error: false, message: '' });
	const [loading, setLoading] = useState(false);

	const [weather, setWeather] = useState({
		city: '',
		country: '',
		temperature: 0,
		humidity: '',
		wind_speed: '',
		clouds: '',
		description: '',
		iconCode: '',
		iconUrl: '',
	});

	const [animToken, setAnimToken] = useState(0);
	const [isCelsius, setIsCelsius] = useState(true);
	const [lang, setLang] = useState('es');

	const [lastQuery, setLastQuery] = useState('');
	const [lastCoords, setLastCoords] = useState(null);

	// Tema (respeta preferencia del sistema)
	const [mode, setMode] = useState(() =>
		window.matchMedia &&
		window.matchMedia('(prefers-color-scheme: dark)').matches
			? 'dark'
			: 'light',
	);
	const theme = useMemo(() => createTheme({ palette: { mode } }), [mode]);

	// --- Fetch por ciudad ---
	const fetchWeatherByCity = async (q, currentLang) => {
		const url = `${API_BASE}?appid=${
			import.meta.env.VITE_API_KEY
		}&units=metric&lang=${currentLang}&q=${encodeURIComponent(q)}`;
		const res = await fetch(url);
		const data = await res.json();

		if (String(data.cod) !== '200') {
			throw {
				message:
					data.message ||
					(currentLang === 'es'
						? 'No se pudo obtener el clima'
						: 'Unable to fetch weather'),
			};
		}

		const iconCode = data.weather?.[0]?.icon || '';
		const officialIconUrl = iconCode
			? `https://openweathermap.org/img/wn/${iconCode}@2x.png`
			: '';

		setWeather({
			city: data.name,
			country: data.sys.country,
			temperature: data.main.temp,
			humidity: data.main.humidity,
			wind_speed: data.wind.speed,
			clouds: data.clouds.all,
			description: data.weather?.[0]?.description ?? '',
			iconCode,
			iconUrl: officialIconUrl,
		});

		setAnimToken(Date.now());
	};

	// --- Fetch por coordenadas ---
	const fetchWeatherByCoords = async ({ lat, lon }, currentLang) => {
		const url = `${API_BASE}?appid=${
			import.meta.env.VITE_API_KEY
		}&units=metric&lang=${currentLang}&lat=${lat}&lon=${lon}`;
		const res = await fetch(url);
		const data = await res.json();

		if (String(data.cod) !== '200') {
			throw {
				message:
					data.message ||
					(currentLang === 'es'
						? 'No se pudo obtener el clima'
						: 'Unable to fetch weather'),
			};
		}

		const iconCode = data.weather?.[0]?.icon || '';
		const officialIconUrl = iconCode
			? `https://openweathermap.org/img/wn/${iconCode}@2x.png`
			: '';

		setWeather({
			city: data.name,
			country: data.sys.country,
			temperature: data.main.temp,
			humidity: data.main.humidity,
			wind_speed: data.wind.speed,
			clouds: data.clouds.all,
			description: data.weather?.[0]?.description ?? '',
			iconCode,
			iconUrl: officialIconUrl,
		});

		setCity(data.name || '');
		setAnimToken(Date.now());
	};

	const onSubmit = async (e) => {
		e.preventDefault();
		setError({ error: false, message: '' });
		setLoading(true);

		try {
			const q = city.trim();
			if (!q) throw { message: T[lang].cityRequired };

			await fetchWeatherByCity(q, lang);
			setLastQuery(q);
			setLastCoords(null);
			setIsCelsius(true);
		} catch (err) {
			setError({
				error: true,
				message:
					err.message ||
					(lang === 'es' ? 'Error desconocido' : 'Unknown error'),
			});
		} finally {
			setLoading(false);
		}
	};

	// Geolocalización (botón externo a la derecha del TextField)
	const handleGeolocate = async () => {
		setError({ error: false, message: '' });

		if (!('geolocation' in navigator)) {
			setError({ error: true, message: T[lang].locNotSupported });
			return;
		}

		setLoading(true);
		try {
			const coords = await new Promise((resolve, reject) => {
				navigator.geolocation.getCurrentPosition(
					(pos) =>
						resolve({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
					(err) => reject(err),
					{ enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
				);
			});

			await fetchWeatherByCoords(coords, lang);
			setLastCoords(coords);
			setLastQuery('');
			setIsCelsius(true);
		} catch (err) {
			const permDenied = err?.code === 1;
			setError({
				error: true,
				message: permDenied
					? T[lang].locDenied
					: err.message ||
					  (lang === 'es' ? 'Error de geolocalización' : 'Geolocation error'),
			});
		} finally {
			setLoading(false);
		}
	};

	// Cambiar idioma y refrescar resultado actual (texto o coords)
	const handleToggleLang = async () => {
		const nextLang = lang === 'es' ? 'en' : 'es';
		setLang(nextLang);

		if (lastCoords || lastQuery) {
			setLoading(true);
			setError({ error: false, message: '' });
			try {
				if (lastCoords) await fetchWeatherByCoords(lastCoords, nextLang);
				else if (lastQuery) await fetchWeatherByCity(lastQuery, nextLang);
			} catch (err) {
				setError({
					error: true,
					message:
						err.message ||
						(nextLang === 'es' ? 'Error desconocido' : 'Unknown error'),
				});
			} finally {
				setLoading(false);
			}
		}
	};

	// ✅ Nueva: reset de búsqueda (limpia todo para buscar otra ciudad)
	const handleResetSearch = () => {
		setCity('');
		setWeather({
			city: '',
			country: '',
			temperature: 0,
			humidity: '',
			wind_speed: '',
			clouds: '',
			description: '',
			iconCode: '',
			iconUrl: '',
		});
		setError({ error: false, message: '' });
		setLastQuery('');
		setLastCoords(null);
		setIsCelsius(true);
	};

	const dict = T[lang];

	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />

			<Container maxWidth="xs" sx={{ mt: 2, pb: 6 }}>
				<Header title={dict.title} mode={mode} setMode={setMode} dict={dict} />

				<SearchBar
					city={city}
					setCity={setCity}
					error={error}
					loading={loading}
					dict={dict}
					onSubmit={onSubmit}
					handleGeolocate={handleGeolocate}
				/>

				<LanguageToggle onToggle={handleToggleLang} label={dict.toggleLang} />

				{/* 👇 Botón de nueva búsqueda (solo si hay resultado o texto) */}
				<ResetSearchButton
					show={Boolean(weather.city || city)}
					lang={lang}
					onReset={handleResetSearch}
				/>

				<WeatherCard
					weather={weather}
					animToken={animToken}
					isCelsius={isCelsius}
					setIsCelsius={setIsCelsius}
					dict={dict}
					toFahrenheit={toFahrenheit}
				/>

				{/* Footer */}
				<Typography textAlign="center" sx={{ mt: 3, fontSize: '10px' }}>
					{dict.powered}{' '}
					<a href="https://openweathermap.org" title="Weather API">
						openweathermap.org
					</a>
				</Typography>
			</Container>
		</ThemeProvider>
	);
}
