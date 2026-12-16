import { tools as localTools } from "@/data/tools";

const DIRECTORY_URL = "https://usewhichtool.com/data/tools.json";

function toCategoryId(value) {
    return value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
}

export function normalizeTool(tool) {
    const remoteCategories = Array.isArray(tool.categories) ? tool.categories : [];
    const categoryNames = remoteCategories.length
        ? remoteCategories.map((category) => category.name)
        : tool.category
            ? [tool.category]
            : [];
    const categoryIds = remoteCategories.length
        ? remoteCategories.map((category) => category.id)
        : categoryNames.map(toCategoryId);
    const website = tool.website || tool.officialUrl || "";
    let logo = tool.logo || null;

    if (!logo && website) {
        try {
            const hostname = new URL(website).hostname;
            logo = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname)}&sz=128`;
        } catch {
            logo = null;
        }
    }

    return {
        ...tool,
        id: tool.id || tool.slug || tool.name,
        slug: tool.slug || tool.id || toCategoryId(tool.name),
        category: categoryNames.join(", ") || "AI Tool",
        categoryIds,
        categoryNames,
        description: tool.description || tool.verdict || "Explore this AI tool.",
        pricing: typeof tool.pricing === "string"
            ? tool.pricing
            : tool.pricing?.type || "Pricing unavailable",
        website,
        detailsUrl: tool.detailsUrl || tool.page || "",
        logo,
        rating: tool.rating ?? null,
        featured: Boolean(tool.featured),
    };
}

function getFallbackData() {
    const tools = localTools.map(normalizeTool);
    const categories = Array.from(
        new Map(
            tools.flatMap((tool) =>
                tool.categoryNames.map((name) => [toCategoryId(name), { id: toCategoryId(name), name }])
            )
        ).values()
    );

    return { categories, tools };
}

export async function getDirectoryData() {
    "use cache";

    try {
        const response = await fetch(DIRECTORY_URL, {
            next: { revalidate: 3600 },
        });

        if (!response.ok) {
            throw new Error(`Directory request failed with status ${response.status}`);
        }

        const data = await response.json();

        return {
            categories: Array.isArray(data.categories) ? data.categories : [],
            tools: Array.isArray(data.tools) ? data.tools.map(normalizeTool) : [],
        };
    } catch {
        return getFallbackData();
    }
}
