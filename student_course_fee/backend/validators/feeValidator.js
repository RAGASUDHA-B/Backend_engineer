import AppError from "../utils/AppError.js";

function validateFee(data){
    const{
        student_name,department,course_fee,percentage,hostel_facility}=data;
    if(!student_name || !department){
            throw new AppError("Student name and department are required",400);

    }

    if(typeof student_name!=="string" || student_name.trim()===""){
        throw new AppError("student name is required and must be a string",400);
    }

    if(typeof department!=="string" || department.trim()===""){
        throw new AppError("department is required and must be string",400);
    }
    if(
        course_fee===undefined || course_fee=== null || course_fee==="" || !Number.isFinite(Number(course_fee)) || Number(course_fee)<0
    ){
        throw new AppError("Invalid course fee",400);
    }
    if(
        percentage===undefined || percentage === null || percentage ==="" || !Number.isFinite(Number(percentage)) || Number(percentage)<0 || Number(percentage)>100
    ){
        throw new AppError("Invalid percentage",400);
    }
    if(typeof hostel_facility!=="boolean"){
        throw new AppError("Invalid hostel facility",400);
    }     
    return true;
}

function validateFeeId(id){
    if(!/^[1-9]\d*$/.test(String(id))){
        return new AppError("invalid fee id",400);
    }
    return true;
}

export default {
     validateFee,validateFeeId
};