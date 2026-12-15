const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";

// common api request handler

const apiRequest = async (endpoint, options = {}) => {
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
    }

    return data;
}
// Get all categories

export const getCategories = async () => {
    return apiRequest("/categories");
}

// get single category

export const getCategoryById = async (id) => {
    return apiRequest(`/categories/${id}`);
}

// create category

export const createCategory = async (categoryData) => {
    return apiRequest("/categories", {
        method: "POST",
        body: JSON.stringify(categoryData),
    });
}

// update category

export const updateCategory = async (id, categoryData) => {
    return apiRequest(`/categories/${id}`, {
        method: "PUT",
        body: JSON.stringify(categoryData),
    });
}

// delete category

export const deleteCategory = async (id) => {
    return apiRequest(`/categories/${id}`, {
        method: "DELETE"
    })
}
