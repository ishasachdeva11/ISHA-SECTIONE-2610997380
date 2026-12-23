
window.onload = function() {
    alert("Welcome to Student Academic Performance Dashboard!");
};


function enterName() {
    let name = prompt("Please enter your name:");

    if (name != null && name.trim() != "") {
        document.getElementById("name").value = name;
    }
}


function calculatePerformance() {

    // Store student details
    let name = document.getElementById("name").value.trim();
    let id = document.getElementById("studentId").value;
    let course = document.getElementById("course").value;

    let gender = document.querySelector(
        'input[name="gender"]:checked'
    );

   
    let html = Number(document.getElementById("html").value);
    let css = Number(document.getElementById("css").value);
    let js = Number(document.getElementById("javascript").value);

   
    if (name == "" || id == "" || course == "" || gender == null) {
        alert("Please fill all student details.");
        return;
    }

  
    let h = document.getElementById("html").value;
    let c = document.getElementById("css").value;
    let j = document.getElementById("javascript").value;

    if (h == "" || c == "" || j == "" ||
        html < 0 || html > 100 ||
        css < 0 || css > 100 ||
        js < 0 || js > 100) {

        document.getElementById("result").innerHTML =
            "Error: Marks must be between 0 and 100.";

        return;
    }

    
    let subjects = document.querySelectorAll(".subject:checked");

    if (subjects.length == 0) {
        alert("Please select at least one subject.");
        return;
    }

    
    let choice = confirm("Do you want to calculate your performance?");

    if (choice == false) {
        return;
    }

    
    let total = 0;
    let passed = true;
    let details = "";

    subjects.forEach(function(subject) {

        let mark = 0;

        if (subject.value == "HTML") {
            mark = html;
        }
        else if (subject.value == "CSS") {
            mark = css;
        }
        else if (subject.value == "JavaScript") {
            mark = js;
        }

        total = total + mark;

        if (mark < 40) {
            passed = false;
        }

        details += subject.value + ": " + mark + "/100<br>";

    });

    
    let average = total / subjects.length;

    
    let grade;

    if (average >= 90) {
        grade = "A+";
    }
    else if (average >= 80) {
        grade = "A";
    }
    else if (average >= 70) {
        grade = "B";
    }
    else if (average >= 60) {
        grade = "C";
    }
    else if (average >= 40) {
        grade = "D";
    }
    else {
        grade = "Fail";
    }

  
    let eligibility = passed ?
        "Eligible for Next Semester" :
        "Not Eligible for Next Semester";

   
    document.getElementById("result").innerHTML =

        "<h2>Academic Performance Result</h2>" +

        "<b>Student Name:</b> " + name + "<br>" +
        "<b>Student ID:</b> " + id + "<br>" +
        "<b>Course:</b> " + course + "<br>" +
        "<b>Gender:</b> " + gender.value + "<br><br>" +

        "<b>Subject Marks:</b><br>" +
        details + "<br>" +

        "<b>Total Marks:</b> " + total + "<br>" +
        "<b>Average Marks:</b> " + average.toFixed(2) + "<br>" +
        "<b>Grade:</b> " + grade + "<br>" +

        "<b>Semester Eligibility:</b> " + eligibility;

}