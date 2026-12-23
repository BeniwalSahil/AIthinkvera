const Category = require("../models/Category");
const Tool = require("../models/Tool");

const defaultCategories = [
    { name: "AI Chatbot", slug: "ai-chatbot", description: "AI assistants and conversational platforms.", icon: "MessageSquare" },
    { name: "AI Image", slug: "ai-image", description: "Tools for generating and editing AI images.", icon: "Image" },
    { name: "AI Coding", slug: "ai-coding", description: "AI-powered coding and development assistants.", icon: "Code" },
    { name: "AI Video", slug: "ai-video", description: "AI video generation and editing platforms.", icon: "Video" },
    { name: "AI Audio", slug: "ai-audio", description: "AI voice, music and audio generation tools.", icon: "Mic" },
    { name: "AI Research", slug: "ai-research", description: "Research, analysis and knowledge discovery tools.", icon: "Brain" },
    { name: "AI Business", slug: "ai-business", description: "AI tools for business productivity and operations.", icon: "BriefcaseBusiness" },
    { name: "AI Design", slug: "ai-design", description: "Creative design and graphic generation tools.", icon: "Palette" },
];
// create category


// New Cetagory features are setup there code new code base fill should be changed and (this line type here for testing purpose only.......)
const createCategory = async (req, res) => {

    // try catch condition should be add there and comment are added before app crashed so that why use the app


    // ssss  just test
    try {
        const { name, slug, description, icon, status } = req.body;
        const normalizedName = name?.trim();
        const normalizedSlug = slug?.trim().toLowerCase();

        if (!normalizedName || !normalizedSlug) {
            return res.status(400).json({
                success: false,
                message: "Category name and slug are required.",
            });
        }

        const existingCategory = await Category.findOne({
            $or: [
                { name: normalizedName },
                { slug: normalizedSlug }
            ],
        });

        if (existingCategory) {
            if (existingCategory) {
                return res.status(409).json({
                    success: false,
                    message: "Category already exists."
                });
            }
        } else {
            console.log("Something went wrong!....");
        }

        const category = await Category.create({
            name: normalizedName,
            slug: normalizedSlug,
            description: description?.trim(),
            icon,
            status: status?.toLowerCase() || "active",
        });

        return res.status(201).json({
            success: true,
            message: "Category created successfully.",
            data: category,
        });
    } catch (error) {
        console.error("Create Category Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to create category."
        })
    }
}

// get all category
const getAllCategories = async (req, res) => {
    try {
        let categories = await Category.find().sort({
            createdAt: -1,
        })

        if (categories.length === 0) {
            await Category.insertMany(defaultCategories);
            categories = await Category.find().sort({ createdAt: -1 });
        }

        const categoriesWithCounts = await Promise.all(
            categories.map(async (category) => ({
                ...category.toObject(),
                tools: await Tool.countDocuments({ category: category._id }),
            }))
        );

        return res.status(200).json({
            success: true,
            total: categoriesWithCounts.length,
            categories: categoriesWithCounts,
        });
    } catch (error) {
        console.error("Get Categories Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch categories."
        })

    }
}

// get single category

const getCategoryById = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);
        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found.",
            })
        }

        return res.status(200).json({
            success: true,
            category,
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch category."
        })
    }
}

// update category

const updateCategory = async (req, res) => {
    try {
        const { name, slug, description, icon, status } = req.body;
        const normalizedName = name?.trim();
        const normalizedSlug = slug?.trim().toLowerCase();

        if (!normalizedName || !normalizedSlug) {
            return res.status(400).json({
                success: false,
                message: "Category name and slug are required.",
            });
        }

        const category = await Category.findByIdAndUpdate(
            req.params.id,
            {
                name: normalizedName,
                slug: normalizedSlug,
                description: description?.trim(),
                icon,
                status: status?.toLowerCase() || "active",
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found",
            })
        }

        return res.status(200).json({
            success: true,
            message: "Category updated successfully.",
            category,
        })
    } catch (error) {
        console.error("Update Category error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Failed to update category.",
        })
    }
};

// const delete category

const deleteCategory = async (req, res) => {
    try {
        const linkedTools = await Tool.countDocuments({ category: req.params.id });

        if (linkedTools > 0) {
            return res.status(409).json({
                success: false,
                message: "This category cannot be deleted while tools are linked to it.",
            });
        }

        const category = await Category.findByIdAndDelete(req.params.id);

        if (!category) {
            return res.status(404).json({
                success: false,
                message: "Category not found.",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Category deleted successfully.",
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to delete category.",
        })
    }
};

module.exports = {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory,
}
