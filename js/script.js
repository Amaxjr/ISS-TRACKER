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
// Coloque este bloco no final ou no início do seu arquivo js/script.js

document.addEventListener('DOMContentLoaded', () => {
  const darkModeToggle = document.getElementById('dark-mode-toggle');

  // Verifica se o usuário já tinha salvo a preferência antes
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
  }

  // Escuta o clique do botão
  darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    // Salva a escolha do usuário no navegador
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
