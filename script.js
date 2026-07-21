const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const error = document.getElementById("error");

const celsius = document.getElementById("celsius");
const fahrenheit = document.getElementById("fahrenheit");
const kelvin = document.getElementById("kelvin");

// Convert on Enter key
temperatureInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        convertTemperature();
    }
});

// Convert Function
function convertTemperature() {

    let temp = temperatureInput.value.trim();

    if (temp === "") {
        error.textContent = "Please enter a temperature.";
        clearResult();
        return;
    }

    if (isNaN(temp)) {
        error.textContent = "Please enter a valid numeric value.";
        clearResult();
        return;
    }

    temp = parseFloat(temp);

    let c, f, k;

    if (unitSelect.value === "celsius") {

        if (temp < -273.15) {
            error.textContent = "Temperature cannot be below Absolute Zero (-273.15°C).";
            clearResult();
            return;
        }

        c = temp;
        f = (temp * 9 / 5) + 32;
        k = temp + 273.15;

    }

    else if (unitSelect.value === "fahrenheit") {

        if (temp < -459.67) {
            error.textContent = "Temperature cannot be below Absolute Zero (-459.67°F).";
            clearResult();
            return;
        }

        f = temp;
        c = (temp - 32) * 5 / 9;
        k = c + 273.15;

    }

    else {

        if (temp < 0) {
            error.textContent = "Temperature cannot be below Absolute Zero (0 K).";
            clearResult();
            return;
        }

        k = temp;
        c = temp - 273.15;
        f = (c * 9 / 5) + 32;

    }

    error.textContent = "";

    celsius.textContent = c.toFixed(2) + " °C";
    fahrenheit.textContent = f.toFixed(2) + " °F";
    kelvin.textContent = k.toFixed(2) + " K";

}

// Reset Function
function resetConverter() {

    temperatureInput.value = "";
    unitSelect.selectedIndex = 0;

    error.textContent = "";

    clearResult();

}

// Clear Results
function clearResult() {

    celsius.textContent = "--";
    fahrenheit.textContent = "--";
    kelvin.textContent = "--";

}