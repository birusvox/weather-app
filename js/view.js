import { icon, weatherName, weatherType } from "./icons.js";

const MAP_LATITUDE_RADIUS = 0.08;
const MAP_LONGITUDE_RADIUS = 0.12;

export function cardHtml(item) {
    const type = weatherType(item.code, item.day);

    return [
        `<article class="card" data-id="${item.id}" data-lat="${item.lat}" data-lon="${item.lon}">`,
        `<button class="close" type="button" data-remove="${item.id}" title="Удалить карточку" aria-label="Удалить карточку">Удалить</button>`,
        `<div class="card-top">${icon(type)}<p class="temp">${item.temp}°</p></div>`,
        `<p class="state">${weatherName(item.code)}</p>`,
        `<p class="place">${formatCoordinate(item.lat)}°, ${formatCoordinate(item.lon)}°</p>`,
        facts(item),
        mapFrame(item),
        `</article>`
    ].join("");
}

function facts(item) {
    return `<ul class="facts">
        <li>Ветер ${item.wind} м/с</li>
        <li>Влажность ${item.humidity}%</li>
        <li>Время ${item.time}, ${item.zone}</li>
    </ul>`;
}

function mapFrame(item) {
    const left = item.lon - MAP_LONGITUDE_RADIUS;
    const bottom = item.lat - MAP_LATITUDE_RADIUS;
    const right = item.lon + MAP_LONGITUDE_RADIUS;
    const top = item.lat + MAP_LATITUDE_RADIUS;
    const box = `${left},${bottom},${right},${top}`;
    const src = `https://www.openstreetmap.org/export/embed.html?bbox=${box}&layer=mapnik&marker=${item.lat}%2C${item.lon}`;

    return `<iframe class="map" title="Карта расположения" src="${src}"></iframe>`;
}

function formatCoordinate(value) {
    return Number(value).toFixed(4).replace(/0+$/, "").replace(/\.$/, "");
}
