
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api",
    headers: {
        "Content-Type": "application/json"
    }
});

export const addEmployee = async (employee) => {
    const response = await API.post("/employees", employee);
    return response.data;
};

export const getEmployees = async () => {
    const response = await API.get("/employees");
    return response.data;
};
