
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";

export const getAllTools = async () => {
    const response = await fetch(`${API_URL}/tools`, {
        method: "GET",
        credentials: "include",
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to fetch tools");
    }

    return result.data;
};
// Get single tool
export const getToolById = async (id) => {
    const response = await fetch(`${API_URL}/tools/${id}`, {
        credentials: "include",
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to fetch tool");
    }

    return result.data;
};

// Create tool
export const createTool = async (toolData) => {
    const response = await fetch(`${API_URL}/tools`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(toolData),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to create tool");
    }

    return result.data;
};

// Update tool
export const updateTool = async (id, toolData) => {
    const response = await fetch(`${API_URL}/tools/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(toolData),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to update tool");
    }

    return result.data;
};

// Delete tool
export const deleteTool = async (id) => {
    const response = await fetch(`${API_URL}/tools/${id}`, {
        method: "DELETE",
        credentials: "include",
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to delete tool");
    }

    return result;
};
