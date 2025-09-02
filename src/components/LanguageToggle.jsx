import { Box, Button } from '@mui/material';

export default function LanguageToggle({ onToggle, label }) {
	return (
		<Box sx={{ mt: 1, display: 'flex', justifyContent: 'center' }}>
			<Button size="small" variant="text" onClick={onToggle}>
				{label}
			</Button>
		</Box>
	);
}
