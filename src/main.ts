
type Grade = number | string | undefined;

type Student = {
    firstName: string;
    lastName: string;
    age: number;
    grades: Grade[];

    takeExam: (grade: number | string) => boolean;
};

function printStudent(student: Student) {
    console.log(`${student.firstName} ${student.lastName} (${student.age})`);
    console.log("==============================");


    const formattedGrades = student.grades.map(grade =>
        grade === undefined ? '*' : grade
    );

    console.log("Grades: " + formattedGrades.join(','));
}

const myStudent: Student = {
    firstName: "Anton",
    lastName: "Meier",
    age: 17,
    grades: [1, 4, 3, 1, 3, 2, 1, 2],


    takeExam: function(grade: number | string): boolean {
        const validStringGrades = ['A', 'B', 'C', 'D', 'E', 'F'];
        let isValid = false;

        if (typeof grade === 'number' && grade >= 1 && grade <= 6 && Number.isInteger(grade)) {
            isValid = true;
        }

        else if (typeof grade === 'string' && validStringGrades.includes(grade.toUpperCase())) {
            grade = grade.toUpperCase();
            isValid = true;
        }

        if (isValid) {
            this.grades.push(grade);
            return true;
        }

        return false;
    }
};

console.log("--- VOR DER PRÜFUNG ---");
printStudent(myStudent);

console.log("\nPrüfung (Note 1) gültig: ", myStudent.takeExam(1));

console.log("Prüfung (Note 7) gültig: ", myStudent.takeExam(7));

console.log("Prüfung (Note 'a') gültig: ", myStudent.takeExam('a'));

console.log("\n--- NACH DER PRÜFUNG ---");
printStudent(myStudent);