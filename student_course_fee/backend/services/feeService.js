function calculateScholarship(percentage){
    if(percentage>=90){
        return 30;
    }
    else if(percentage>=80){
        return 20;
    }
    else if(percentage>=70){
        return 10;
    }  
    else{
        return 0;
    }
};

function calculatefee(data){
    const{
        student_name,department,course_fee,percentage,hostel_facility
    }=data;

    if(!student_name || !department){
        throw new Error("enter student name and departemtn are required field");

    }

    if(!Number.isFinite(Number(course_fee)) || Number(course_fee)<0){
        throw new Error("course fee should be non negative value");
    }

    if(!Number.isFinite(Number(percentage)) || Number(percentage)<0 || Number(percentage)>100){
        throw new Error("percentage must be between 0 and 100");
    }
    if(typeof hostel_facility !== "boolean"){
        throw new Error("hostel facility must be true or false");
    }

    const fee=Number(course_fee);
    const marks=Number(percentage);
    const scholarship_percentage=calculateScholarship(marks);
    const hostel_fee=hostel_facility?5000:0;
    const scholarship_amount=fee*scholarship_percentage/100;

    const total_fee=fee-scholarship_amount+hostel_fee;

    return{
        student_name,
        department,
        course_fee:fee,
        percentage:marks,
        scholarship_percentage,
        scholarship_amount,
        hostel_facility,
        hostel_fee,
        total_fee
    };
}
module.exports={
    calculateScholarship,
    calculatefee
};