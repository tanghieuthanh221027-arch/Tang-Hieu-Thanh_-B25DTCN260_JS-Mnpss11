const students = [
    { id: 1, name: "Nguyen Van A", age: 17, gpa: 3.5, status: "active" },
    { id: 2, name: "Tran Thi B", age: 18, gpa: 3.8, status: "active" },
    { id: 3, name: "Le Van C", age: 19, gpa: 2.9, status: "inactive" },
];

let condition = true;

const showMenu = () => {
    let choice = +prompt(`----- STUDENT MANAGEMENT SYSTEM -----
1. Create Student
2. Read All Students
3. Filter Schoolarship Candidates(GPA > 8.0)
4. Update Student Profile
5. Delete Record
6. Compliance Verification
7. Academic Statistics
8. Data Normalization
9. Exit
------------------------------------
Enter choice : `);
    return choice;
}

const createStudent = () => {
    let fullname = prompt("Enter name : ");
    let age = parseInt(prompt("Enter age : "));
    let gpa = parseFloat(prompt("Enter GPA : "));
    let status = prompt("Enter status : ");
    if (status !== "active" && status !== "inactive") return alert("Invalid status ! Must be active or inactive !");

    let newStudent = {
        id: students.length > 0 ? students[students.length - 1].id + 1 : 1,
        name: fullname,
        age: age,
        gpa: gpa,
        status: status,
    }

    students.push(newStudent);
    alert(`Student create successfully !\n id : ${newStudent.id}, name : ${newStudent.name}, age : ${newStudent.age}, gpa : ${newStudent.gpa}, status : ${newStudent.status}\n`);
}

const showStudentList = () => {
    let studentProfile = students.map(student => `id : ${student.id}, name : ${student.name}, age : ${student.age}, gpa : ${student.gpa}, status : ${student.status}`);
    return alert(studentProfile.join("\n"));
}

const filterGoodGPA = () => {
    let goodGpaStudent = students.filter(value => value.gpa > 8).map(student => `id : ${student.id}, age : ${student.age}, gpa : ${student.gpa}, status : ${student.status}`);
    return alert(goodGpaStudent.join("\n"));
}

const updateInfoStudent = () => {
    let updateByid = +prompt("Enter id to update : ");

    let student = students.find(s => s.id === updateByid);

    if (!student) {
        alert("Student not found !");
        return;
    } else {
        alert(`Found : id : ${student.id}, name : ${student.name}, age : ${student.age}, gpa : ${student.gpa}, status : ${student.status}`);
        student.name = prompt("Enter new name:", student.name);
        student.gpa = +prompt("Enter new gpa:", student.gpa);
    }
};

const deleteStudent = () => {
    let deleteId = +prompt("Enter id to delete : ");

    let index = students.findIndex(s => s.id === deleteId);

    if (index === -1) {
        alert("Student not found !");
        return;
    }

    let s = students[index];
    let confirm = prompt(`Are you sure you want to delete ? \n` +
        `id : ${s.id}, name : ${s.name}, age : ${s.age}, gpa : ${s.gpa}, status : ${s.status} \n` +
        `Type "yes" to confirm : `
    );
    if (confirm.toLowerCase() === "yes") {
        students.splice(index, 1);
        alert("Student deleted successfully !");
    } else {
        alert("Delete cancelled !")
    }
}

const complianceVerification = () => {
    let minors = [], inactive = [];

    for (let id in students) {
        let s = students[id];

        if (s.age < 18) minors.push(`${s.name} (Age: ${s.age})`);
        if (s.status !== "active") inactive.push(`${s.name} (Status: ${s.status})`);
    }

    alert(
        `Has at least one student under 18: ${minors.length ? "YES" : "NO"}\n` +
        (minors.length ? `\nMinors found:\n${minors.join("\n")}\n` : "") +
        `\nAll students have "active" status: ${inactive.length ? "NO" : "YES"}\n` +
        (inactive.length ? `\nInactive students:\n${inactive.join("\n")}` : "")
    );
}

const averageGpa = () => {
    const list = Object.values(students);

    if (!list.length) {
        alert("No data.");
        return;
    }

    const avg = list.reduce((sum, s) => sum + s.gpa, 0) / list.length;

    alert("Average GPA: " + avg.toFixed(2));
}

const dataNormalization = () => {
    let student = students.map(s => {
        return {
            id: s.id,
            name: s.name.toUpperCase(),
            age : s.age,
            gpa : s.gpa,
            status : s.status,
        }
    });

    let studentList = student.map(s => `id : ${s.id}, name : ${s.name}, age : ${s.age}, gpa : ${s.gpa}, status : ${s.status}`);
    alert(studentList.join("\n"));
}

const eachChoice = () => {
    do {
        switch (showMenu()) {
            case 1: {
                createStudent();
                break;
            }

            case 2: {
                showStudentList();
                break;
            }

            case 3: {
                filterGoodGPA();
                break;
            }

            case 4: {
                updateInfoStudent();
                break;
            }

            case 5: {
                deleteStudent();
                break;
            }

            case 6: {
                complianceVerification();
                break;
            }

            case 7: {
                averageGpa();
                break;
            }

            case 8: {
                dataNormalization();
                break;
            }

            case 9: {
                alert("Goodbye! Thank you for using Student Management System !");
                condition = false;
                break;
            }

            default: {
                alert("Invalid choice! Please enter a number from 1 to 9 !");
                break;
            }
        }
    } while (condition);
}

eachChoice();

