const service = require("../services/billService");

const addBill = async (req, res) => {
    try {
        const bill = await service.calculateBill(req.body);

        res.status(201).json({
            message: "Bill saved successfully",
            bill
        });

    } catch (error) {
        console.error("Add bill error:", error);

        res.status(400).json({
            message: error.message
        });
    }
};

const getBills = async (req, res) => {
    try {
        const bills = await service.getBills();

        res.status(200).json(bills);

    } catch (error) {
        console.error("Get bills error:", error);

        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    addBill,
    getBills
};