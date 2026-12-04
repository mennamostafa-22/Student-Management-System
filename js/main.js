
// 1. Student Class with Encapsulation

class Student {

    #grades;
    #attendance;

    constructor(id, name, grades, attendance) {

        this.id = id;
        this.name = name;

        this.grades = grades;
        this.attendance = attendance;
    }

    // Setter for grades
    set grades(value) {

        if (!Array.isArray(value) || value.length !== 3) {
            throw new Error("يجب إدخال درجات المواد الثلاث");
        }

        if (value.some(grade =>
            grade === "" ||
            grade === null ||
            !Number.isFinite(grade) ||
            grade < 0 ||
            grade > 100
        )) {
            throw new Error("الدرجات يجب أن تكون بين 0 و 100");
        }

        this.#grades = value;
    }

    // Getter for grades
    get grades() {
        return this.#grades;
    }

    // Setter for attendance
    set attendance(value) {

        if (
            value === "" ||
            value === null ||
            !Number.isFinite(value) ||
            value < 0 ||
            value > 100
        ) {
            throw new Error("نسبة الحضور يجب أن تكون بين 0 و 100");
        }

        this.#attendance = value;
    }

    // Getter for attendance
    get attendance() {
        return this.#attendance;
    }

    // Calculate Average
    calculateAverage() {

        const total = this.grades.reduce(
            (sum, grade) => sum + grade, 0
        );

        return total / this.grades.length;
    }

    // Get Grade Letter
    getGradeLetter(average) {

        if (average >= 90) return "A";
        if (average >= 80) return "B";
        if (average >= 70) return "C";
        if (average >= 60) return "D";
        if (average >= 50) return "E";

        return "F";
    }

    // Get Final Status
    getFinalStatus() {

        const average = this.calculateAverage();

        if (average >= 50 && this.attendance >= 75) {
            return "ناجح";
        }

        return "يحتاج مراجعة";
    }
}


// 2. Empty Students Array

const studentsList = [];


// 3. Get HTML Elements

const studentName = document.getElementById("studentName");

const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");

const attendance = document.getElementById("attendance");

const addButton = document.getElementById("addStudent");

const graceButton = document.getElementById("graceButton");

const errorBox = document.getElementById("errorBox");

const studentsDisplay = document.getElementById("studentsDisplay");

const graceReport = document.getElementById("graceReport");


// 4. Add Student Button

addButton.onclick = function () {

    try {

        errorBox.classList.add("d-none");
        errorBox.innerText = "";

        const name = studentName.value.trim();

        if (name === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        const grades = [
            grade1.value === "" ? "" : Number(grade1.value),
            grade2.value === "" ? "" : Number(grade2.value),
            grade3.value === "" ? "" : Number(grade3.value)
        ];

        const studentAttendance =
            attendance.value === ""
                ? ""
                : Number(attendance.value);

        // Create New Student Object

        const student = new Student(
            studentsList.length + 1,
            name,
            grades,
            studentAttendance
        );

        // Add Student to Array

        studentsList.push(student);

        // Display Student

        const li = document.createElement("li");

        li.className = "list-group-item";

        li.textContent = `رقم ${student.id} - ${student.name}`;

        studentsDisplay.appendChild(li);

        // Clear Inputs

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

        graceReport.innerHTML = "";

    }

    catch (error) {

        errorBox.innerText = error.message;

        errorBox.classList.remove("d-none");

    }

};


// 5. Grace Committee Button

graceButton.onclick = function () {

    // Filter

    const strugglingStudents = studentsList.filter(student => {

        const average = student.calculateAverage();

        return average >= 40 && average <= 49;

    });


    // Map

    const upgradedAverages = strugglingStudents.map(student => {

        return student.calculateAverage() + 5;

    });


    // Reduce

    const totalUpgradedAverages = upgradedAverages.reduce(
        (sum, currentAverage) => sum + currentAverage,
        0
    );


    // Calculate General Average

    const strugglingCount = upgradedAverages.length;

    const generalAverage = strugglingCount > 0
        ? totalUpgradedAverages / strugglingCount
        : 0;


    // Display Report

    if (strugglingCount === 0) {

        graceReport.innerHTML = `
            <div class="alert alert-info">
                لا يوجد طلاب متعثرون حالياً.
            </div>
        `;

        return;
    }


    let reportHTML = `

        <div class="alert alert-success">

            <h5>📊 التقرير النهائي للجنة الرأفة</h5>

            <p>
                عدد الطلاب المتعثرين:
                <strong>${strugglingCount}</strong>
            </p>

            <h6>أسماء الطلاب ودرجاتهم بعد الرأفة:</h6>

            <ul>
    `;


    strugglingStudents.forEach((student, index) => {

        reportHTML += `

            <li>
                ${student.name}

                - المتوسط الأصلي:
                ${student.calculateAverage().toFixed(1)}

                - المتوسط بعد الرأفة:
                ${upgradedAverages[index].toFixed(1)}
            </li>

        `;

    });


    reportHTML += `

            </ul>

            <hr>

            <h5>
                المتوسط العام بعد الرأفة:
                ${generalAverage.toFixed(1)}
            </h5>

        </div>

    `;


    graceReport.innerHTML = reportHTML;

};
