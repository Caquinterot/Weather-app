
# Weather App

Aplicación web desarrollada en React + Vite que permite consultar el clima actual de cualquier ciudad del mundo utilizando la API de OpenWeatherMap.

## Características

- Búsqueda de clima por nombre de ciudad.
- Detección automática de ciudad por IP al cargar la página.
- Visualización de temperatura, humedad, velocidad del viento, nubosidad y descripción del clima.
- Interfaz moderna y responsiva usando Material UI.
- Manejo profesional de errores y mensajes claros al usuario.

## Instalación

1. Clona el repositorio:
	```bash
	git clone <url-del-repositorio>
	cd Weather_app_2
	```
2. Instala las dependencias:
	```bash
	npm install
	```
3. Configura las variables de entorno:
	- Crea un archivo `.env.local` en la raíz del proyecto con el siguiente contenido:
	  ```env
	  VITE_OPEN_WEATHER_API_KEY=tu_api_key_de_openweathermap
	  VITE_IPINFO_TOKEN=tu_token_de_ipinfo
	  ```
	- Reemplaza los valores por tus claves reales.

4. Inicia la aplicación:
	```bash
	npm run dev
	```

## Uso

- Ingresa el nombre de una ciudad y haz clic en "Buscar" para ver el clima actual.
- Al cargar la página, la app intentará detectar tu ciudad automáticamente.

## Créditos
- [OpenWeatherMap](https://openweathermap.org/) para datos de clima.
- [Material UI](https://mui.com/) para componentes de interfaz.

## Licencia

Este proyecto es de uso educativo y libre para modificar y mejorar.
