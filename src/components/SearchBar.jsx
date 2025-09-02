import { LoadingButton } from '@mui/lab';
import { Box, TextField, Tooltip, IconButton } from '@mui/material';
import MyLocationIcon from '@mui/icons-material/MyLocation';

export default function SearchBar({
	city,
	setCity,
	error,
	loading,
	dict,
	onSubmit,
	handleGeolocate,
}) {
	return (
		<Box
			sx={{ display: 'grid', gap: 2 }}
			component="form"
			autoComplete="off"
			onSubmit={onSubmit}
		>
			{/* Campo de ciudad + botón de geolocalización a la derecha */}
			<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
				<TextField
					id="city"
					label={dict.cityLabel}
					variant="outlined"
					size="small"
					required
					fullWidth
					value={city}
					onChange={(e) => setCity(e.target.value)}
					error={error.error}
					helperText={error.message}
				/>

				<Tooltip title={dict.geoTooltip}>
					<span>
						<IconButton
							aria-label={dict.geoTooltip}
							onClick={handleGeolocate}
							size="medium"
							disabled={loading}
							sx={{
								border: '1px solid',
								borderColor: 'divider',
								borderRadius: '8px',
								height: 40,
								width: 40,
							}}
						>
							<MyLocationIcon />
						</IconButton>
					</span>
				</Tooltip>
			</Box>

			<LoadingButton
				type="submit"
				variant="contained"
				loading={loading}
				loadingIndicator={dict.searching}
				sx={(theme) => ({
					bgcolor: theme.palette.mode === 'dark' ? '#1e88e5' : '#1565c0',
					color: '#fff',
					'&:hover': {
						bgcolor: theme.palette.mode === 'dark' ? '#1565c0' : '#0d47a1',
					},
					transition: 'background-color 0.3s ease',
				})}
			>
				{dict.search}
			</LoadingButton>
		</Box>
	);
}
