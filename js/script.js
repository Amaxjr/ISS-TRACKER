import { initializeMap, updateISSMarker } from "./map.js";
import { getISSData,getAstronautsData } from "./api.js";

initializeMap();

async function loadISSData() {
    try {
        const data = await getISSData();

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

data.people.forEach(person => {
    const li = document.createElement("li");
    li.innerHTML = `
        <strong>${person.name}</strong>
        <small>${person.spacecraft}</small>
    `;
    list.appendChild(li);
});
    } catch (error) {
        console.error(error);
    }
}

document.addEventListener('DOMContentLoaded', () => {
  const darkModeToggle = document.getElementById('dark-mode-toggle');

  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
  }

  darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
      localStorage.setItem('theme', 'dark');
    } else {
      localStorage.setItem('theme', 'light');
    }
  });
});


loadISSData();
loadAstronautsData();

setInterval(loadISSData, 5000);
