const API_URL = "http://localhost:8080/api/devices";

export async function getDevices() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch IoT devices");
        }

        return await response.json();

    } catch (error) {
        console.error("Device API Error:", error);
        throw error;
    }
}