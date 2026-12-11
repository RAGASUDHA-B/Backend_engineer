import React, { useEffect, useState } from "react";
import { addBill, getBills } from "./api";

function App() {
    const [customerId, setCustomerId] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [previousReading, setPreviousReading] = useState("");
    const [currentReading, setCurrentReading] = useState("");

    const [bills, setBills] = useState([]);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [calculatedBill, setCalculatedBill] = useState(null);

    // Fetch saved bills from backend
    const loadBills = async () => {
        try {
            const data = await getBills();
            setBills(data);
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        loadBills();
    }, []);

    // Calculate bill and save it
    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");
        setCalculatedBill(null);

        try {
            const result = await addBill({
                customerId,
                customerName,
                previousReading: Number(previousReading),
                currentReading: Number(currentReading)
            });

            setCalculatedBill(result.bill);

            setMessage(result.message);

            setCustomerId("");
            setCustomerName("");
            setPreviousReading("");
            setCurrentReading("");

            await loadBills();

        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div>
            <h1>Electricity Bill Calculation</h1>

            {message && <p>{message}</p>}
            {error && <p>Error: {error}</p>}

            <h2>Enter Customer Details</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Customer ID: </label>

                    <input
                        type="text"
                        value={customerId}
                        onChange={(e) => setCustomerId(e.target.value)}
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Customer Name: </label>

                    <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Previous Reading: </label>

                    <input
                        type="number"
                        min="0"
                        value={previousReading}
                        onChange={(e) => setPreviousReading(e.target.value)}
                        required
                    />
                </div>

                <br />

                <div>
                    <label>Current Reading: </label>

                    <input
                        type="number"
                        min="0"
                        value={currentReading}
                        onChange={(e) => setCurrentReading(e.target.value)}
                        required
                    />
                </div>

                <br />

                <button type="submit">
                    Calculate and Save Bill
                </button>
            </form>

            {calculatedBill && (
                <div>
                    <h2>Calculated Bill</h2>

                    <p>Customer ID: {calculatedBill.customer_id}</p>

                    <p>Customer Name: {calculatedBill.customer_name}</p>

                    <p>Previous Reading: {calculatedBill.previous_reading}</p>

                    <p>Current Reading: {calculatedBill.current_reading}</p>

                    <p>Units Consumed: {calculatedBill.units_consumed}</p>

                    <h3>
                        Total Amount: ₹{calculatedBill.total_amount}
                    </h3>
                </div>
            )}

            <hr />

            <h2>Saved Electricity Bills</h2>

            <button type="button" onClick={loadBills}>
                Refresh Bills
            </button>

            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Customer ID</th>
                        <th>Customer Name</th>
                        <th>Previous Reading</th>
                        <th>Current Reading</th>
                        <th>Units</th>
                        <th>Amount</th>
                    </tr>
                </thead>

                <tbody>
                    {bills.map((bill) => (
                        <tr key={bill.id}>
                            <td>{bill.id}</td>
                            <td>{bill.customer_id}</td>
                            <td>{bill.customer_name}</td>
                            <td>{bill.previous_reading}</td>
                            <td>{bill.current_reading}</td>
                            <td>{bill.units_consumed}</td>
                            <td>₹{bill.total_amount}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default App;