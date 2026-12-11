const repository=require("../repositories/employeeRepository");

const getEmployee=async ()=>{
    return await repository.getAllEmployees();
};

const createEmployee=async (data)=>{
    const{
        name,department,basicSalary,totalWorkingDays,daysWorked}=data;
        
        const basic=Number(basicSalary);
        const total=Number(totalWorkingDays);
        const worked=Number(daysWorked);

        if(!name?.trim() || !department?.trim()){
            throw new Error("name and department are required");
    }

    if(
        !Number.isFinite(basic) || basic<=0 ||
        !Number.isInteger(total) || total<=0 ||
        !Number.isInteger(worked) || worked<0 ||
        worked>total
    ){
        throw new Error("Invalid salary or working days");

    }
    const earnedBasic=(basic/total)*worked;
    const hra=earnedBasic*0.10;
    const da=earnedBasic*0.40;
    const pf=earnedBasic*0.05;
    const finalSalary=earnedBasic+hra+da-pf;

    return await repository.addEmployee({
        name:name.trim(),
        department:department.trim(),
        basicSalary:basic,
        totalWorkingDays:total,
        daysWorked:worked,
        earnedBasic:earnedBasic.toFixed(2),
        hra:hra.toFixed(2),
        da:da.toFixed(2),
        pf:pf.toFixed(2),
        finalSalary:finalSalary.toFixed(2)
    });
};


module.exports={
    getEmployee,
    createEmployee
};