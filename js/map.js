let map;
let issMarker;

const issIcon = L.icon({
    iconUrl: "assets/iss-icon.png",
    iconSize: [50, 32],
    iconAnchor: [25, 16]
});

export function initializeMap() {
    map = L.map("map").setView([0, 0], 2);

    L.tileLayer(
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution: "&copy; OpenStreetMap contributors"
        }
    ).addTo(map);
}

export function updateISSMarker(latitude, longitude) {
    if (!issMarker) {
        issMarker = L.marker([latitude, longitude], {
            icon: issIcon
        }).addTo(map);
    } else {
        issMarker.setLatLng([latitude, longitude]);
    }

    map.panTo([latitude, longitude]);
}