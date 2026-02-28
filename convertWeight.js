module.exports = convertWeight = (weight, from, to) => {
    // First convert everything to kilograms (base unit)
    const toKilograms = {
        milligram: 0.000001,
        gram: 0.001,
        kilogram: 1,
        ounce: 0.028349523125,
        pound: 0.45359237
    };

    // Check if units are valid
    if (!toKilograms.hasOwnProperty(from) || !toKilograms.hasOwnProperty(to)) {
        throw new Error('Invalid unit. Supported units: milligram, gram, kilogram, ounce, pound');
    }

    // Convert to kilograms first, then to target unit
    const weightInKilograms = weight * toKilograms[from];
    const result = weightInKilograms / toKilograms[to];

    return result;
};
