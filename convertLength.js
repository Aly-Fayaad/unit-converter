module.exports = convertLength = (length, from, to) => {
    // First convert everything to meters (base unit)
    const toMeters = {
        millimeter: 0.001,
        centimeter: 0.01,
        meter: 1,
        kilometer: 1000,
        inch: 0.0254,
        foot: 0.3048,
        yard: 0.9144,
        mile: 1609.344
    };

    // Check if units are valid
    if (!toMeters.hasOwnProperty(from) || !toMeters.hasOwnProperty(to)) {
        throw new Error('Invalid unit. Supported units: millimeter, centimeter, meter, kilometer, inch, foot, yard, mile');
    }

    // Convert to meters first, then to target unit
    const lengthInMeters = length * toMeters[from];
    const result = lengthInMeters / toMeters[to];
    
    return result;
};