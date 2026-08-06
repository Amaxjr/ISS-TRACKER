import { initializeMap, updateISSMarker } from "./map.js";
import { getISSData,getAstronautsData } from "./api.js";

initializeMap();

async function loadISSData() {
    try {
        const data = await getISSData();

        console.log(data);
        document.getElementById("latitude").textContent = data.latitude.toFixed(2);
        document.getElementById("longitude").textContent = data.longitude.toFixed(2);
        document.getElementById("altitude").textContent = data.altitude.toFixed(2) + " km";
        document.getElementById("velocity").textContent = data.velocity.toFixed(2)  + " km/h";


        updateISSMarker(data.latitude, data.longitude);

        document.getElementById("status-text").textContent = "Tracking";
        document.getElementById("last-updated").textContent = new Date().toLocaleTimeString();

    } catch (error) {
        console.error(error);
    }
}
async function loadAstronautsData() {
    try {
        const data = await getAstronautsData();

        const list = document.getElementById("astronauts-list");

        list.innerHTML = "";

        data.people_in_space.forEach(person => {
            const li = document.createElement("li");
            listItem.innerHTML = `
                <strong>${person.name}</strong>
                <small>${person.craft}</small>
            `;
            li.textContent = `${person.name} - ${person.spacecraft}`;

            list.appendChild(li);
        });

    } catch(error) {
        console.error(error);
    }
}

loadISSData();
loadAstronautsData();

setInterval(loadISSData, 5000);
