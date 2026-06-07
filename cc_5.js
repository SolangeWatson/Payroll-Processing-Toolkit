const employees =  [
    {name: "Jason", hourlyRate: 15, hoursWorked: 35},
    {name: "James", hourlyRate: 20 , hoursWorked: 17},
    {name: "Jack", hourlyRate: 13, hoursWorked: 43}
];
function calculateBasePay(rate,hours) {
    return Math.min(hours,40)  * rate;
}
function calculateOvertimePay(rate,hours) {
    if (hours> 40) 
       { return (hours - 40)* rate * 1.5; 
}
return 0 ;
}
 
function calculateTaxes(grossPay) {
     return grossPay * 0.15;
    
}
function processPayroll(employee) {
    const basePay=calculateBasePay(employee.hourlyRate,employee.hoursWorked);
    const overtimePay= calculateOvertimePay(employee.hourlyRate, employee.hoursWorked);
    const grossPay= basePay + overtimePay;
    const taxes = calculateTaxes(grossPay);
    const netPay= grossPay-taxes;

    return {
        name: employee.name,
        basePay,
        overtimePay,
        grossPay,
        netPay
    };
}
for (const employee of employees) {
    const payroll= processPayroll(employee);
    console.log(payroll);
}
