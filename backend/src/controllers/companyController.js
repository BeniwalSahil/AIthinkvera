
const Company = require("../models/Company");
const Tool = require("../models/Tool");

const companyFields = ({
    name,
    website,
    email,
    category,
    foundedYear,
    headquarters,
    logo,
    description,
    status,
}) => ({
    name: name?.trim(),
    website: website?.trim(),
    email: email?.trim().toLowerCase(),
    category: category?.trim(),
    foundedYear: foundedYear === "" || foundedYear === undefined ? null : foundedYear,
    headquarters: headquarters?.trim(),
    logo: logo?.trim(),
    description: description?.trim(),
    status: status || "Active",
});

// Add Company
exports.createCompany = async (req, res) => {
    try {
        const {
            name,
            website,
            email,
            category,
            foundedYear,
            headquarters,
            logo,
            description,
            status
        } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                success: false,
                message: "Company name is required",
            });
        }

        const company = await Company.create(companyFields(req.body));

        res.status(201).json({
            success: true,
            message: "Company created successfully",
            data: company,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get All Companies
exports.getCompanies = async (req, res) => {
    try {
        const {
            search,
            status,
            category,
            page = 1,
            limit = 10
        } = req.query;

        const filter = {};

        if (search) {
            filter.name = {
                $regex: search,
                $options: "i"
            };
        }

        if (status) {
            filter.status = status;
        }

        if (category) {
            filter.category = category;
        }

        const pageNumber = Math.max(Number(page) || 1, 1);
        const pageSize = Math.min(Math.max(Number(limit) || 10, 1), 100);
        const companies = await Company.find(filter)
            .sort({ createdAt: -1 })
            .skip((pageNumber - 1) * pageSize)
            .limit(pageSize);

        const total = await Company.countDocuments(filter);
        const companiesWithCounts = await Promise.all(
            companies.map(async (company) => ({
                ...company.toObject(),
                tools: await Tool.countDocuments({ company: company.name }),
            }))
        );

        res.status(200).json({
            success: true,
            total,
            page: pageNumber,
            totalPages: Math.ceil(total / pageSize),
            data: companiesWithCounts,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get Single Company
exports.getCompanyById = async (req, res) => {
    try {
        const company = await Company.findById(req.params.id);

        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company not found",
            });
        }

        const tools = await Tool.countDocuments({ company: company.name });

        res.status(200).json({
            success: true,
            data: { ...company.toObject(), tools },
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid company ID",
        });
    }
};


// Update Company
exports.updateCompany = async (req, res) => {
    try {
        if (!req.body.name?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Company name is required",
            });
        }

        const company = await Company.findByIdAndUpdate(
            req.params.id,
            companyFields(req.body),
            {
                new: true,
                runValidators: true,
            }
        );

        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Company updated successfully",
            data: company
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// Delete Company
exports.deleteCompany = async (req, res) => {
    try {
        const company = await Company.findByIdAndDelete(req.params.id);

        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Company deleted successfully",
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Invalid Company ID"
        });
    }
};


// Update Company Status
exports.updateCompanyStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Active", "Inactive"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid company status",
            });
        }

        const company = await Company.findByIdAndUpdate(
            req.params.id,
            { status },
            {
                new: true,
                runValidators: true
            }
        );

        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Company status updated",
            data: company,
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};
