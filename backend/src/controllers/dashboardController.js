const Tool = require("../models/Tool");
const Company = require("../models/Company");
const Category = require("../models/Category");

const formatRelativeTime = (date) => {
    const elapsed = Math.max(Date.now() - new Date(date).getTime(), 0);
    const minutes = Math.floor(elapsed / 60000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;

    const days = Math.floor(hours / 24);
    return `${days} day${days === 1 ? "" : "s"} ago`;
};

const getDashboardOverview = async (req, res) => {
    try {
        const year = new Date().getFullYear();
        const yearStart = new Date(year, 0, 1);
        const nextYearStart = new Date(year + 1, 0, 1);

        const [
            totalTools,
            activeTools,
            totalCompanies,
            totalCategories,
            recentTools,
            recentCompanies,
            recentCategories,
            monthlyToolCounts,
        ] = await Promise.all([
            Tool.countDocuments(),
            Tool.countDocuments({ status: "active" }),
            Company.countDocuments(),
            Category.countDocuments(),
            Tool.find()
                .populate("category", "name")
                .sort({ createdAt: -1 })
                .limit(4),
            Company.find().sort({ createdAt: -1 }).limit(4),
            Category.find().sort({ createdAt: -1 }).limit(4),
            Tool.aggregate([
                {
                    $match: {
                        createdAt: { $gte: yearStart, $lt: nextYearStart },
                    },
                },
                {
                    $group: {
                        _id: { $month: "$createdAt" },
                        tools: { $sum: 1 },
                    },
                },
                { $sort: { _id: 1 } },
            ]),
        ]);

        const monthlyCounts = new Map(
            monthlyToolCounts.map((item) => [item._id, item.tools])
        );
        const chart = Array.from({ length: 12 }, (_, index) => ({
            month: new Date(year, index, 1).toLocaleString("en-US", {
                month: "short",
            }),
            tools: monthlyCounts.get(index + 1) || 0,
        }));

        const activities = [
            ...recentTools.map((tool) => ({
                title: "New AI tool added",
                detail: `${tool.name} was added to ${tool.category?.name || "the directory"}`,
                time: formatRelativeTime(tool.createdAt),
                type: "tool",
                createdAt: tool.createdAt,
            })),
            ...recentCompanies.map((company) => ({
                title: "Company added",
                detail: `${company.name} company profile was created`,
                time: formatRelativeTime(company.createdAt),
                type: "company",
                createdAt: company.createdAt,
            })),
            ...recentCategories.map((category) => ({
                title: "Category added",
                detail: `${category.name} category was created`,
                time: formatRelativeTime(category.createdAt),
                type: "category",
                createdAt: category.createdAt,
            })),
        ]
            .sort((first, second) => new Date(second.createdAt) - new Date(first.createdAt))
            .slice(0, 4)
            .map(({ createdAt, ...activity }) => activity);

        return res.status(200).json({
            success: true,
            data: {
                stats: {
                    totalTools,
                    activeTools,
                    totalCompanies,
                    totalCategories,
                    pendingSubmissions: 0,
                    monthlyVisitors: null,
                },
                chart,
                recentTools: recentTools.map((tool) => ({
                    name: tool.name,
                    category: tool.category?.name || "Uncategorized",
                    pricing: tool.pricing || "-",
                    status: tool.status === "active" ? "Active" : "Inactive",
                    date: tool.createdAt,
                })),
                activities,
            },
        });
    } catch (error) {
        console.error("Dashboard Overview Error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to load dashboard overview.",
        });
    }
};

module.exports = { getDashboardOverview };
