const pool = require("../config/db");

const getAllEmployees = async () => {
    const result = await pool.query(
        "SELECT * FROM employees ORDER BY id DESC"
    );

    return result.rows;
};

const addEmployee=async(employee)=>{
    const{name,department,basicSalary,totalWorkingDays,daysWorked}=employee;
    const query=`insert into employees(
    name,department,basic_salary,total_working_days,days_worked,earned_basic,hra,da,pf,final_salary)values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) returning *`;
    const values=[name,department,basicSalary,totalWorkingDays,daysWorked,employee.earnedBasic,employee.hra,employee.da,employee.pf,employee.finalSalary];

    const result=await pool.query(query,values);
    return result.rows[0];
};


module.exports = { getAllEmployees ,addEmployee};