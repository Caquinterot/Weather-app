import { Box, Typography, Button, Fade, Divider } from '@mui/material';
import AirIcon from '@mui/icons-material/Air';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import CloudIcon from '@mui/icons-material/Cloud';
import { capitalize } from '../utils';

export default function WeatherCard({
	weather,
	animToken,
	isCelsius,
	setIsCelsius,
	dict,
	toFahrenheit,
}) {
	if (!weather.city) return null;

	// Conversión de viento a km/h (API devuelve en m/s cuando units=metric)
	const windKmh =
		typeof weather.wind_speed === 'number'
			? (weather.wind_speed * 3.6).toFixed(1)
			: null;

	// Builder de cada estadística (dato con ícono y etiqueta)
	const Stat = ({ show, icon, label, value }) =>
		show ? (
			<Box
				sx={{
					display: 'flex',
					alignItems: 'center',
					gap: 1,
					justifyContent: 'center',
					p: 1,
				}}
			>
				{icon}
				<Box sx={{ textAlign: 'left' }}>
					<Typography variant="caption" sx={{ opacity: 0.8 }}>
						{label}
					</Typography>
					<Typography variant="body2" fontWeight={600}>
						{value}
					</Typography>
				</Box>
			</Box>
		) : null;

	return (
		<Box sx={{ mt: 3, display: 'grid', gap: 2, textAlign: 'center' }}>
			<Typography variant="h4" component="h2">
				{weather.city}, {weather.country}
			</Typography>

			{weather.iconUrl && (
				<Fade in key={`icon-${animToken}`} timeout={400}>
					<Box
						component="img"
						alt={weather.description}
						src={weather.iconUrl}
						sx={{
							margin: '0 auto',
							width: 96,
							height: 96,
							objectFit: 'contain',
						}}
					/>
				</Fade>
			)}

			<Typography variant="h5" component="h3">
				{isCelsius
					? `${weather.temperature.toFixed(1)} °C`
					: `${toFahrenheit(weather.temperature).toFixed(1)} °F`}
			</Typography>

			<Button
				size="small"
				variant="outlined"
				onClick={() => setIsCelsius(!isCelsius)}
				sx={{ maxWidth: 180, margin: '0 auto' }}
			>
				{dict.toggleUnitTo} {isCelsius ? dict.unitF : dict.unitC}
			</Button>

			<Fade in key={`desc-${animToken}`} timeout={450}>
				<Typography variant="h6" component="h4">
					{capitalize(weather.description)}
				</Typography>
			</Fade>

			{/* Divider elegante antes de métricas */}
			<Divider sx={{ my: 2 }} />

			{/* ---- FILA DE MÉTRICAS ---- */}
			<Box
				sx={{
					mt: 1,
					display: 'grid',
					gridTemplateColumns: {
						xs: '1fr 1fr 1fr',
					},
					gap: 1,
					justifyItems: 'center',
					alignItems: 'stretch',
				}}
			>
				<Stat
					show={windKmh !== null}
					icon={<AirIcon fontSize="small" />}
					label={dict?.cityLabel === 'City' ? 'Wind' : 'Viento'}
					value={`${windKmh} km/h`}
				/>
				<Stat
					show={typeof weather.humidity === 'number'}
					icon={<WaterDropIcon fontSize="small" />}
					label={dict?.cityLabel === 'City' ? 'Humidity' : 'Humedad'}
					value={`${weather.humidity}%`}
				/>
				<Stat
					show={typeof weather.clouds === 'number'}
					icon={<CloudIcon fontSize="small" />}
					label={dict?.cityLabel === 'City' ? 'Cloudiness' : 'Nubosidad'}
					value={`${weather.clouds}%`}
				/>
			</Box>
			{/* ---- FIN MÉTRICAS ---- */}
		</Box>
	);
}
