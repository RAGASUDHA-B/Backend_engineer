const pool = require("../config/db");

const addBill = async (bill) => {
    const {
        customerId,
        customerName,
        previousReading,
        currentReading,
        unitsConsumed,
        totalAmount
    } = bill;

    const query = `
        INSERT INTO electricity_bills
        (
            customer_id,
            customer_name,
            previous_reading,
            current_reading,
            units_consumed,
            total_amount
        )
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
    `;

    const values = [
        customerId,
        customerName,
        previousReading,
        currentReading,
        unitsConsumed,
        totalAmount
    ];

    const result = await pool.query(query, values);

    return result.rows[0];
};

const getAllBills = async () => {
    const result = await pool.query(
        "SELECT * FROM electricity_bills ORDER BY id DESC"
    );

    return result.rows;
};

module.exports = {
    addBill,
    getAllBills
};