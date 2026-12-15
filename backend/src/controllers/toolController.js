const Tool = require("../models/Tool");
// create tool
const createTool = async (req, res) => {
    try {
        const {
            name,
            slug,
            description,
            logo,
            websiteUrl,
            company,
            category,
            pricing,
            tags,
            features,
            status,
            featured,
        } = req.body;

        if (!name?.trim() || !slug?.trim() || !description?.trim() || !websiteUrl?.trim() || !category) {
            return res.status(400).json({
                success: false,
                message: "Name, slug, description, website, and category are required.",
            });
        }

        const existingTool = await Tool.findOne({
            $or: [{ name }, { slug }],
        });

        if (existingTool) {
            return res.status(409).json({
                success: false,
                message: "Tool name or slug already exists",
            });
        }
        const tool = await Tool.create({
            name,
            slug,
            description,
            logo,
            websiteUrl,
            company,
            category,
            pricing,
            tags,
            features,
            status,
            featured
        });

        res.status(201).json({
            success: true,
            message: "Tool created successfully",
            data: tool,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// get all tools

const getAllTools = async (req, res) => {
    try {
        const tools = await Tool.find()
            .populate("category", "name slug")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: tools.length,
            data: tools,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}


// get single tool
const getToolById = async (req, res) => {
    try {
        const tool = await Tool.findById(req.params.id)
            .populate("category", "name slug");

        if (!tool) {
            return res.status(404).json({
                success: false,
                message: "Tool not found",
            });
        }

        res.status(200).json({
            success: true,
            data: tool,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        })
    }
};

//Update Tool
const updateTool = async (req, res) => {
    try {
        const tool = await Tool.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true,
            }
        ).populate("category", "name slug");

        if (!tool) {
            return res.status(404).json({
                success: false,
                message: "Tool not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Tool updated successfully",
            data: tool,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}

// delete tool

const deleteTool = async (req, res) => {
    try {
        const tool = await Tool.findByIdAndDelete(req.params.id);

        if (!tool) {
            return res.status(404).json({
                success: false,
                message: "Tool not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Tool deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    createTool,
    getAllTools,
    getToolById,
    updateTool,
    deleteTool,
}
