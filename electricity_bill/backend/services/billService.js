const repository = require("../repositories/billRepository");

const calculateBill = async (bill) => {
    const {
        customerId,
        customerName,
        previousReading,
        currentReading
    } = bill;

    if (!customerId || !customerName) {
        throw new Error("Customer ID and name are required");
    }

    const previous = Number(previousReading);
    const current = Number(currentReading);

    if (
        !Number.isInteger(previous) ||
        !Number.isInteger(current) ||
        previous < 0 ||
        current < previous
    ) {
        throw new Error("Invalid meter readings");
    }

    const unitsConsumed = current - previous;

    let totalAmount;

    if (unitsConsumed <= 200) {
        totalAmount = unitsConsumed * 2;
    } else {
        totalAmount = 400 + (unitsConsumed - 200) * 5;
    }

    const newBill = {
        customerId: customerId.trim(),
        customerName: customerName.trim(),
        previousReading: previous,
        currentReading: current,
        unitsConsumed,
        totalAmount
    };

    return await repository.addBill(newBill);
};

const getBills = async () => {
    return await repository.getAllBills();
};

module.exports = {
    calculateBill,
    getBills
};