function calculateResult() {

    // Get student name
    let name = document.getElementById("studentName").value.trim();

    // Store subject names
    let subjects = [
        "Mathematics",
        "Science",
        "English",
        "Computer Science",
        "Physics"
    ];

    // Get marks from input fields
    let marks = [
        Number(document.getElementById("math").value),
        Number(document.getElementById("science").value),
        Number(document.getElementById("english").value),
        Number(document.getElementById("computer").value),
        Number(document.getElementById("physics").value)
    ];

    // Validate input
    if (name === "") {
        alert("Please enter student name");
        return;
    }

    for (let i = 0; i < marks.length; i++) {

        let input = document.getElementById(
            ["math", "science", "english", "computer", "physics"][i]
        );

        if (input.value.trim() === "" || marks[i] < 0 || marks[i] > 100) {
            alert("Please enter valid marks between 0 and 100 in every subject");
            return;
        }
    }

    // Calculate total marks
    let total = 0;

    for (let i = 0; i < marks.length; i++) {
        total = total + marks[i];
    }

    // Calculate percentage
    let percentage = total / 5;

    // Calculate grade
    let grade;

    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 40) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    // Check pass or fail
    let status = "PASS";

    for (let i = 0; i < marks.length; i++) {

        if (marks[i] < 33) {
            status = "FAIL";
            break;
        }
    }

    // Find highest and lowest marks
    let highest = Math.max(...marks);
    let lowest = Math.min(...marks);

    let highestIndex = marks.indexOf(highest);
    let lowestIndex = marks.indexOf(lowest);

    let highestSubject = subjects[highestIndex];
    let lowestSubject = subjects[lowestIndex];

    // Performance feedback
    let feedback;

    if (percentage >= 90) {
        feedback = "Excellent performance! Keep it up.";
    }
    else if (percentage >= 75) {
        feedback = "Very good performance! Keep improving.";
    }
    else if (percentage >= 60) {
        feedback = "Good effort! There is room for improvement.";
    }
    else if (percentage >= 40) {
        feedback = "You need to work harder. Keep practicing.";
    }
    else {
        feedback = "You need to focus more on your studies.";
    }

    // Display subject-wise marks
    let subjectHTML = "";

    for (let i = 0; i < subjects.length; i++) {

        subjectHTML += `
            <div class="result-item">
                ${subjects[i]} : ${marks[i]} / 100
            </div>
        `;
    }

    // Display final result
    let result = document.getElementById("result");

    result.innerHTML = `
        <h2>Performance Report</h2>

        <div class="result-item">
            <b>Student Name:</b> ${name}
        </div>

        <div class="result-item">
            <b>Total Marks:</b> ${total} / 500
        </div>

        <div class="result-item">
            <b>Percentage:</b> ${percentage.toFixed(2)}%
        </div>

        <div class="result-item">
            <b>Grade:</b> ${grade}
        </div>

        <div class="result-item">
            <b>Status:</b>
            <span class="${status === "PASS" ? "pass" : "fail"}">
                ${status}
            </span>
        </div>

        <h3>Subject-wise Performance</h3>

        ${subjectHTML}

        <div class="result-item">
            <b>Highest Scoring Subject:</b>
            ${highestSubject} (${highest})
        </div>

        <div class="result-item">
            <b>Lowest Scoring Subject:</b>
            ${lowestSubject} (${lowest})
        </div>

        <div class="feedback">
            <b>Performance Feedback</b>
            <p>${feedback}</p>
        </div>
    `;

    result.style.display = "block";
}


// Reset the form
function resetForm() {

    document.getElementById("studentName").value = "";

    document.getElementById("math").value = "";
    document.getElementById("science").value = "";
    document.getElementById("english").value = "";
    document.getElementById("computer").value = "";
    document.getElementById("physics").value = "";

    document.getElementById("result").style.display = "none";
}