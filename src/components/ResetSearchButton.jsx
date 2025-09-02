import { Box, Button } from '@mui/material';

export default function ResetSearchButton({ show, lang, onReset }) {
	if (!show) return null;

	return (
		<Box sx={{ mt: 0.5, display: 'flex', justifyContent: 'center' }}>
			<Button size="small" variant="text" onClick={onReset}>
				{lang === 'es' ? 'Nueva búsqueda' : 'New search'}
			</Button>
		</Box>
	);
}
