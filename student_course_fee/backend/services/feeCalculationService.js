function calculateScholarship(percentage) {
    if (percentage >= 90) return 30;
    if (percentage >= 80) return 20;
    if (percentage >= 70) return 10;

    return 0;
}

function roundMoney(value) {
    return Math.round((value + Number.EPSILON) * 100) / 100;
}

function calculateFee(data) {
    const fee = Number(data.course_fee);
    const percentage = Number(data.percentage);

    const scholarship_percentage =
        calculateScholarship(percentage);

    const scholarship_amount = roundMoney(
        fee * scholarship_percentage / 100
    );

    const hostel_fee = data.hostel_facility ? 5000 : 0;

    const total_fee = roundMoney(
        fee - scholarship_amount + hostel_fee
    );

    return {
        student_name: data.student_name.trim(),
        department: data.department.trim(),
        course_fee: fee,
        percentage,
        scholarship_percentage,
        scholarship_amount,
        hostel_facility: data.hostel_facility,
        hostel_fee,
        total_fee
    };
}

export default {
    calculateScholarship,calculateFee
};