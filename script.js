const apiKey = "7b021039df744bf2ab662916261002";

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const error = document.getElementById("error");

    error.innerText = "";

    if (!city) {
        error.innerText = "Please enter a city name";
        return;
    }

    try {
        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city},IN`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("city").innerText =
            `${data.location.name}, ${data.location.country}`;

        document.getElementById("temperature").innerText =
            `Temperature: ${data.current.temp_c} °C`;

        document.getElementById("description").innerText =
            data.current.condition.text;

        document.getElementById("icon").src =
            `https:${data.current.condition.icon}`;

    } catch (err) {
        error.innerText = "City not found or API issue";
    }
}
