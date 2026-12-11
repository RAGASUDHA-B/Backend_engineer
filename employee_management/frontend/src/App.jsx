
import { useState, useEffect } from "react";
import { addEmployee, getEmployees } from "./api";
import "./App.css";

function App() {
    const [employee, setEmployee] = useState({
        name: "",
        department: "",
        basicSalary: "",
        totalWorkingDays: "",
        daysWorked: ""
    });

    const [employees, setEmployees] = useState([]);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const fetchEmployees = async () => {
        try {
            const data = await getEmployees();
            setEmployees(data);
        } catch (err) {
            console.error("Fetch error:", err);
            setError("Cannot load employees. Check backend server.");
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setEmployee((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        const basic = Number(employee.basicSalary);
        const total = Number(employee.totalWorkingDays);
        const worked = Number(employee.daysWorked);

        if (
            !employee.name.trim() ||
            !employee.department.trim() ||
            !Number.isFinite(basic) ||
            basic <= 0 ||
            !Number.isInteger(total) ||
            total <= 0 ||
            !Number.isInteger(worked) ||
            worked < 0 ||
            worked > total
        ) {
            setError("Please enter valid employee and salary details.");
            return;
        }

        setLoading(true);

        try {
            const response = await addEmployee({
                name: employee.name.trim(),
                department: employee.department.trim(),
                basicSalary: basic,
                totalWorkingDays: total,
                daysWorked: worked
            });

            setMessage(response.message || "Employee saved successfully!");

            setEmployee({
                name: "",
                department: "",
                basicSalary: "",
                totalWorkingDays: "",
                daysWorked: ""
            });

            await fetchEmployees();

        } catch (err) {
            console.error("Save error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to save employee. Check your backend and database."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app">
            <header className="header">
                <h1>Employee Salary Management</h1>
                <p>Manage employee details and salary records</p>
            </header>

            <main className="container">

                <section className="form-card">
                    <h2>Add Employee</h2>

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label>Employee Name</label>
                            <input
                                type="text"
                                name="name"
                                placeholder="Enter employee name"
                                value={employee.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Department</label>
                            <input
                                type="text"
                                name="department"
                                placeholder="Enter department"
                                value={employee.department}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Basic Salary (₹)</label>
                            <input
                                type="number"
                                name="basicSalary"
                                placeholder="Enter basic salary"
                                min="0.01"
                                step="0.01"
                                value={employee.basicSalary}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Total Working Days</label>
                            <input
                                type="number"
                                name="totalWorkingDays"
                                placeholder="Enter total working days"
                                min="1"
                                step="1"
                                value={employee.totalWorkingDays}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Days Worked</label>
                            <input
                                type="number"
                                name="daysWorked"
                                placeholder="Enter days worked"
                                min="0"
                                step="1"
                                value={employee.daysWorked}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button type="submit" disabled={loading}>
                            {loading ? "Saving..." : "Save Employee"}
                        </button>

                    </form>

                    {message && (
                        <p className="success">{message}</p>
                    )}

                    {error && (
                        <p className="error">{error}</p>
                    )}
                </section>

                <section className="table-card">
                    <div className="table-heading">
                        <h2>Employee Records</h2>
                        <button
                            type="button"
                            className="refresh-btn"
                            onClick={fetchEmployees}
                        >
                            Refresh
                        </button>
                    </div>

                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Department</th>
                                    <th>Basic Salary</th>
                                    <th>Days Worked</th>
                                    <th>Final Salary</th>
                                </tr>
                            </thead>

                            <tbody>
                                {employees.length > 0 ? (
                                    employees.map((emp) => (
                                        <tr key={emp.id}>
                                            <td>{emp.id}</td>
                                            <td>{emp.name}</td>
                                            <td>{emp.department}</td>
                                            <td>₹{Number(emp.basic_salary).toFixed(2)}</td>
                                            <td>{emp.days_worked}</td>
                                            <td>
                                                ₹{Number(emp.final_salary).toFixed(2)}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6">
                                            No employee records found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    <p className="record-count">
                        Total Employees: {employees.length}
                    </p>
                </section>

            </main>
        </div>
    );
}

export default App;
