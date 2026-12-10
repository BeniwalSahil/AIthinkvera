const { FaS } = require("react-icons/fa6");
const Category = require("../models/Category");
// create category
const createCategory = async (req, res) => {
    try {
        const { name, slug, description, icon, status } = req.body;

        if (!name || !slug) {
            return res.status(400).json({
                success: false,
                message: "Category name and slug are required.",
            });
        }

        const existingCategory = await Category.findOne({
            $or: [
                { name: name.trim() },
                { slug: slug.trim().toLowerCase() }
            ],
        });

        if (existingCategory) {
            return res.status(409).json({
                success: false,
                messsage: "Category already exists."
            });
        }

        const Category = await Category.create({
            name, slug, description, icon, status
        });

        return res.status(201).json({
            success: true,
            message: "Category created successfully."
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
        const categories = await Category.find().sort({
            createdAt: -1,
        })

        return res.status(200).json({
            success: true,
            total: categories.length,
            categories,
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

        const category = await Category.findByIdAndUpdate(
            req.params.id,
            { name, slug, description, icon, status },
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
        const category = await Category.findByIdAndUpdate(req.params.id);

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