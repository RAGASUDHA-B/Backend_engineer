const pool=require("../config/db");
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

module.exports={
    createFee,
    getAllFees,
    getFeeById     
};

