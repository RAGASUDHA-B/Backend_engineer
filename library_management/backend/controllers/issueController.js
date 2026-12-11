const service = require("../services/issueService");

const issueBook = async (req, res) => {
    try {
        const issue = await service.issueBook(req.body);

        res.status(201).json({
            message: "Book issued successfully",
            issue
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

const getIssues = async (req, res) => {
    try {
        const issues = await service.getIssues();

        res.status(200).json(issues);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const renewBook = async (req, res) => {
    try {
        const issue = await service.renewBook(req.params.issueId);

        res.status(200).json({
            message: "Book renewed successfully. Due date extended by 15 days.",
            issue
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

const returnBook = async (req, res) => {
    try {
        const issue = await service.returnBook(req.params.issueId);

        res.status(200).json({
            message: "Book returned successfully",
            issue
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

module.exports = {
    issueBook,
    getIssues,
    renewBook,
    returnBook
};