import { Tooltip, IconButton, Typography } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

export default function Header({ title, mode, setMode, dict }) {
	return (
		<>
			{/* Botón fijo arriba a la derecha para modo oscuro/claro */}
			<Tooltip title={mode === 'dark' ? dict.lightMode : dict.darkMode}>
				<IconButton
					aria-label={mode === 'dark' ? dict.lightMode : dict.darkMode}
					onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
					sx={{
						position: 'fixed',
						top: 24,
						right: 24,
						zIndex: 1300,
						bgcolor: 'background.paper',
						boxShadow: 2,
						borderRadius: '50%',
					}}
				>
					{mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
				</IconButton>
			</Tooltip>

			<Typography variant="h3" component="h1" align="center" gutterBottom>
				{title}
			</Typography>
		</>
	);
}
