function validateFee(data){
    const{
        student_name,department,course_fee,percentage,hostel_facility}=data;
    if(!student_name || !department){
            throw new TypeError("Student name and department are required");

    }

    if(typeof student_name!=="string" || student_name.trim()===""){
        throw new TypeError("student name is required and must be a string");
    }

    if(typeof department!=="string" || department.trim()===""){
        throw new TypeError("department is required and must be string");
    }
    if(
        course_fee===undefined || course_fee=== null || course_fee==="" || !Number.isFinite(Number(course_fee)) || Number(course_fee)<0
    ){
        throw new TypeError("Invalid course fee");
    }
    if(
        percentage===undefined || percentage === null || percentage ==="" || !Number.isFinite(Number(percentage)) || Number(percentage)<0 || Number(percentage)>100
    ){
        throw new TypeError("Invalid percentage");
    }
    if(typeof hostel_facility!=="boolean"){
        throw new TypeError("Invalid hostel facility");
    }     
    return true;
}

function validateFeeId(id){
    if(!/^[1-9]\d*$/.test(String(id))){
        return new TypeError("invalid fee id");
    }
    return true;
}

export default {
     validateFee,validateFeeId
};