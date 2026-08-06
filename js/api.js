export async function getISSData() {
    const response = await fetch("https://api.wheretheiss.at/v1/satellites/25544");

    if (!response.ok) {
        throw new Error("Failed to fetch ISS data");
    }

    return await response.json();
}
export async function getAstronautsData() {
    const response = await fetch("http://api.open-notify.org/astros.json");
    if (!response.ok) {
        throw new Error("Failed to fetch astronauts data");
    }
    return await response.json();
}