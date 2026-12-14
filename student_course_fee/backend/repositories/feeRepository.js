import pool from "../config/db.js"   //////////
async function createFee(data){
    const{
        student_name,
        department,
        course_fee,
        percentage,
        scholarship_percentage,
        scholarship_amount,
        hostel_facility,
        hostel_fee,
        total_fee
    }=data;

    const query=`insert into student_fees(
    student_name,department,course_fee,percentage,scholarship_percentage,scholarship_amount,hostel_facility,hostel_fee,total_fee)
    values($1,$2,$3,$4,$5,$6,$7,$8,$9) returning *;`;

    const values=[student_name,department,course_fee,percentage,
        scholarship_percentage,scholarship_amount,hostel_facility,
        hostel_fee,total_fee
    ];

    const result=await pool.query(query,values);
    return result.rows[0];
}

async function getAllFees(){
    const result=await pool.query("select*from student_fees order by fee_id desc");
    return result.rows;
}

async function getFeeById(id){
    const result=await pool.query("select*from student_fees where fee_id=$1",[id]);
    return result.rows[0];
}

async function updateFee(id,data){
    const{
        student_name,department,course_fee,percentage,scholarship_percentage,scholarship_amount,hostel_facility,hoste_fee,total_fee
    }=data;

    const query=`UPDATE student_fees set student_name=$1,
    department=$2,course_Fee=$3,percentage=$4,scholarship_percentage=$5,scholarship_amount=$6,hostel_facility=$7,hostel_fee=$8,total_fee=$9 where fee_id =$10 returning*;`;
    const values=[student_name,department,course_fee,percentage,scholarship_percentage,scholarship_amount,hostel_facility,hostel_fee,total_fee,id];
    return result.rows[0];
}

async function deleteFee(id){
    const result=await pool.query("delete from student_fees where fee_id=$1 returning *",[id]);
    return result.rows[0];
}
export default {createFee,getAllFees,getFeeById,updateFee,deleteFee};



