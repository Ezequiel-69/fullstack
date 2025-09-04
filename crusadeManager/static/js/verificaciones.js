// Que sea un String, No null
function notNullString(value) {
    if (value === null || value === undefined || value.trim() === "") {
        return false;
    }
    return true;
}

// Que sea un numero positivo, No null
function notNullPositiveNumber(value) {
    if (value === null || value === undefined || isNaN(value) || value <= 0) {
        return false;
    }
    return true;
}

// Que sea un numero negativo, No null
function notNullPositiveNumber(value) {
    if (value === null || value === undefined || isNaN(value) || value >= 0) {
        return false;
    }
    return true;
}
