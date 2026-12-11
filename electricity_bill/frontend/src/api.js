const API_URL = "http://localhost:5000/api/bills";

export const addBill = async (bill) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(bill)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to save bill");
    }

    return data;
};

export const getBills = async () => {
    const response = await fetch(API_URL);

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch bills");
    }

    return data;
};