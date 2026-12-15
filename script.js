// Variable
const passingScore = 60;


function calculateGrade(score) {
    if (score >= 90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else if (score >= 60) {
        return "D";
    } else {
        return "F";
    }
}


function checkGrade() {


    let score = Number(document.getElementById("scoreInput").value);

    if (isNaN(score) || score < 0 || score > 100) {
        document.getElementById("result").innerHTML =
            "Please enter a valid score between 0 and 100.";
        return;
    }

    let grade = calculateGrade(score);

    let status;


    if (score >= passingScore) {
        status = "PASS";
    } else {
        status = "FAIL";
    }

    document.getElementById("result").innerHTML = `
        Score: ${score}<br>
        Grade: ${grade}<br>
        Status: ${status}
    `;
}