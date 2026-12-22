const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";
// New Comment add there for newest area section about (Justing testing purpose only......)
export const getDashboardOverview = async () => {
    const response = await fetch(`${API_URL}/dashboard/overview`, {
        credentials: "include",
        cache: "no-store",
    });
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to load dashboard overview");
    }

    return result.data;
};
