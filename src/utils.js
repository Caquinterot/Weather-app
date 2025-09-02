// Capitaliza la primera letra
export const capitalize = (str) =>
	str ? str.charAt(0).toUpperCase() + str.slice(1) : '';

// Conversión °C -> °F
export const toFahrenheit = (celsius) => (celsius * 9) / 5 + 32;
