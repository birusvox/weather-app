export async function loadWeather(lat, lon) {
    const params = new URLSearchParams({
        latitude: String(lat),
        longitude: String(lon),
        current: "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day",
        timezone: "auto",
        wind_speed_unit: "ms"
    });
    const response = await fetch("https://api.open-meteo.com/v1/forecast?" + params);

    if (!response.ok) {
        throw new Error("Сервис погоды не ответил");
    }

    return readCurrent(await response.json(), lat, lon);
}

function readCurrent(data, lat, lon) {
    const now = data?.current;
    const time = typeof now?.time === "string" ? now.time.split("T")[1] : null;

    if (!isCurrentWeather(now) || !time || typeof data?.timezone !== "string") {
        throw new Error("Сервис вернул неполные данные о погоде");
    }

    return {
        lat,
        lon,
        temp: Math.round(now.temperature_2m),
        wind: Math.round(now.wind_speed_10m * 10) / 10,
        humidity: now.relative_humidity_2m,
        code: now.weather_code,
        day: now.is_day === 1,
        time: time.slice(0, 5),
        zone: data.timezone
    };
}

function isCurrentWeather(current) {
    return current &&
        typeof current.temperature_2m === "number" &&
        typeof current.relative_humidity_2m === "number" &&
        typeof current.weather_code === "number" &&
        typeof current.wind_speed_10m === "number" &&
        typeof current.is_day === "number";
}
