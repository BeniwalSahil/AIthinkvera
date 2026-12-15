const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";

export const createCompany = async (companyData) => {
    const response = await fetch(`${API_URL}/companies`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(companyData),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to create company");
    }

    return result;
}

// get companies

export const getCompanies = async (params = {}) => {
    const query = new URLSearchParams(params).toString();

    const response = await fetch(
        `${API_URL}/companies?${query}`,
        {
            credentials: "include",
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to fetch companies");
    }

    return result;
}

// get  single company

export const getCompanyById = async (id) => {
    const response = await fetch(`${API_URL}/companies/${id}`, {
        credentials: "include",
    });
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to fetch company");
    }
    return result;
};

// update company data

export const updateCompany = async (id, data) => {
    const response = await fetch(`${API_URL}/companies/${id}`, {
        method: "PUT",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to update company");
    }

    return result;
};

// Delete Company 
export const deleteCompany = async (id) => {
    const response = await fetch(`${API_URL}/companies/${id}`, {
        method: "DELETE",
        credentials: "include",
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to delete company");
    }

    return result;
};
