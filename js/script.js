import { initializeMap, updateISSMarker } from "./map.js";
import { getISSData } from "./api.js";

initializeMap();

async function loadISSData() {
    try {
        const data = await getISSData();

        console.log(data);

        updateISSMarker(data.latitude, data.longitude);

    } catch (error) {
        console.error(error);
    }
}

loadISSData();