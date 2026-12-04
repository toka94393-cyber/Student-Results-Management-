JavaScript

// =================================
// 1. Student Class - Encapsulation
// =================================

class Student {
    #name;
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        if (!name || !name.trim()) {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.#name = name.trim();
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    set grade1(value) {
        if (value === "" || value === null || value === undefined ||
            !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("درجة المادة الأولى يجب أن تكون من 0 إلى 100");
        }
        this.#grade1 = Number(value);
    }

    set grade2(value) {
        if (value === "" || value === null || value === undefined ||
            !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("درجة المادة الثانية يجب أن تكون من 0 إلى 100");
        }
        this.#grade2 = Number(value);
    }

    set grade3(value) {
        if (value === "" || value === null || value === undefined ||
            !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("درجة المادة الثالثة يجب أن تكون من 0 إلى 100");
        }
        this.#grade3 = Number(value);
    }

    set attendance(value) {
        if (value === "" || value === null || value === undefined ||
            !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("نسبة الحضور يجب أن تكون من 0 إلى 100");
        }
        this.#attendance = Number(value);
    }

    get name() {
        return this.#name;
    }

    get average() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}

// =================================
// 2. Students Array
// =================================

let studentsList = [];

// =================================
// 3. Get HTML Elements
// =================================

const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsDisplay = document.getElementById("studentsList");
const mercyReport = document.getElementById("mercyReport");

// =================================
// 4. Display Students
// =================================

function displayStudents() {
    if (studentsList.length === 0) {
        studentsDisplay.innerHTML = "لا يوجد طلاب حتى الآن";
        return;
    }

    studentsDisplay.innerHTML = studentsList.map((student, index) => `
        <div class="alert alert-light border mb-2">
            <strong>${index + 1} - ${student.name}</strong>
            <br>
            متوسط الدرجات: ${student.average.toFixed(2)}
        </div>
    `).join("");
}

// =================================
// 5. Add Student - Try & Catch
// =================================

addStudentBtn.onclick = function () {
    try {
        errorBox.classList.add("d-none");
        errorBox.textContent = "";

        const student = new Student(
            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        studentsList.push(student);

        displayStudents();

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

    } catch (error) {
        errorBox.textContent = error.message;
        errorBox.classList.remove("d-none");
    }
};

// =================================
// 6. Mercy Committee
// Filter + Map + Reduce
// =================================

mercyBtn.onclick = function () {

    const strugglingStudents = studentsList.filter(student =>
        student.average >= 40 && student.average <= 49
    );

    const studentsAfterMercy = strugglingStudents.map(student => ({
        name: student.name,
        newAverage: student.average + 5
    }));

    let generalAverage = 0;

    if (studentsAfterMercy.length > 0) {

        const total = studentsAfterMercy.reduce(
            (sum, student) => sum + student.newAverage,
            0
        );

        generalAverage = total / studentsAfterMercy.length;
    }

    if (studentsAfterMercy.length === 0) {
        mercyReport.innerHTML = `
            <div class="alert alert-info">
                لا يوجد طلاب متعثرون يستحقون الرأفة.
            </div>
        `;
        return;
    }

    mercyReport.innerHTML = `
        <div class="alert alert-success">
            <h5>التقرير النهائي للجنة الرأفة</h5>

            <p>
                عدد الطلاب المتعثرين:
                <strong>${studentsAfterMercy.length}</strong>
            </p>

            <h6>أسماء الطلاب بعد الرأفة:</h6>

            <ul>
                ${studentsAfterMercy.map(student => `
                    <li>
                        ${student.name}
                        - المتوسط بعد الرأفة:
                        ${student.newAverage.toFixed(2)}
                    </li>
                `).join("")}
            </ul>

            <hr>

            <p>
                المتوسط العام بعد الرأفة:
                <strong>${generalAverage.toFixed(2)}</strong>
            </p>
        </div>
    `;
};

