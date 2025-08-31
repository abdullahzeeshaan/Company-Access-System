let role = prompt("Please enter your role: Admin, Manager, Employee, Intern");

let access;
let experience;
let department;

if (role === "Admin" || role === "admin" || role === "ADMIN") {
    access = true;

} else if (role === "Manager" || role === "manager" || role === "MANAGER") {
    experience = +prompt("Please enter your years of experience");

    if (experience >= 2) {
        access = true;
    } else {
        access = false;
    }

} else if (role === "Employee" || role === "employee" || role === "EMPLOYEE") {
    experience = +prompt("Please enter your years of experience");

    if (experience > 3) {
        department = prompt("Please enter your department: IT, HR, Finance, Science");

        if (department === "IT" || department === "it" || department === "It" || department === "HR" || department === "hr" || department === "Hr"){
            access = true;
        } else {
            access = false;
        }

    } else {
        access = false;
    }

} else if (role === "Intern" || role === "intern" || role === "INTERN") {
    access = false;

} else {
    access = false;
}

if (access === true) {
    console.log("Access Granted");
} else {
    console.log("Access Denied");
}
