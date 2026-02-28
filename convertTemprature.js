module.exports = convertTemperature = (temp, from, to) => {

    const units = ['celsius', 'fahrenheit', 'kelvin'];

    // Validate units
    if (!units.includes(from) || !units.includes(to)) {
        throw new Error('Invalid unit. Supported units: celsius, fahrenheit, kelvin');
    }

    // If same unit, return directly
    if (from === to) return temp;

    let tempInCelsius;

    // Convert everything to Celsius first (base unit)
    switch (from) {
        case 'celsius':
            tempInCelsius = temp;
            break;
        case 'fahrenheit':
            tempInCelsius = (temp - 32) * 5 / 9;
            break;
        case 'kelvin':
            tempInCelsius = temp - 273.15;
            break;
    }

    // Convert from Celsius to target unit
    switch (to) {
        case 'celsius':
            return tempInCelsius;
        case 'fahrenheit':
            return (tempInCelsius * 9 / 5) + 32;
        case 'kelvin':
            return tempInCelsius + 273.15;
    }
};
