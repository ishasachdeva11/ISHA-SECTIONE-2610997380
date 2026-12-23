function calculateGrade() {

    let name = document.getElementById("name").value;
    let marks = Number(document.getElementById("marks").value);
    let grade;

    if (name == "") {
        document.getElementById("result").innerHTML =
            "Please enter student name.";
    }

    else if (document.getElementById("marks").value == "" ||
             marks < 0 || marks > 100) {
        document.getElementById("result").innerHTML =
            "Please enter valid marks between 0 and 100.";
    }

    else if (marks >= 90) {
        grade = "A+";
    }

    else if (marks >= 80) {
        grade = "A";
    }

    else if (marks >= 70) {
        grade = "B";
    }

    else if (marks >= 60) {
        grade = "C";
    }

    else if (marks >= 40) {
        grade = "D";
    }

    else {
        grade = "Fail";
    }

    if (grade != undefined) {
        document.getElementById("result").innerHTML =
            "Student Name: " + name +
            "<br>Marks: " + marks +
            "<br>Grade: " + grade;
    }
}