export async function getISSData() {
    const response = await fetch("https://api.wheretheiss.at/v1/satellites/25544");

    if (!response.ok) {
        throw new Error("Failed to fetch ISS data");
    }

    return await response.json();
}