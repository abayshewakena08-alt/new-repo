
function showMessage() {
    alert("Warning message");}


 function showMessage() {
    confirm("Do you want to continue?");}

function showMessage() {
    prompt("What is your name?");}

// innerHtml
function changeText() {
    document.getElementById("demo").innerHTML =
        "Hello JavaScript!";
}
// conditional statement
function checkResult() {
    let mark = Number(document.getElementById("mark").value);

    if (mark >= 50 && mark <= 100) {
        document.getElementById("result").innerHTML = "PASS";
    }
    else if (mark >= 0 && mark < 50) {
        document.getElementById("result").innerHTML = "FAIL";
    }
    else {
        document.getElementById("result").innerHTML =
            "Enter a mark between 0 and 100";
    }
}
// loops
let output = "";

for (let i = 1; i <=5; i++) {
    output += i + "<br>";
}
document.getElementById("numbers").innerHTML = output;

// Arrays
let subjects = ["JavaScript", "HTML", "CSS"];

document.getElementById("courses").innerHTML =
    subjects[0] + "<br>" +
    subjects[1] + "<br>" +
    subjects[2];

// functions
    function calculate() {
    let a = 30;
    let b = 20;

    let sum= a + b;

    document.getElementById("answer").innerHTML = sum;
}
// events
document.getElementById("myButton")
.addEventListener("click", function() {
    document.getElementById("message").innerHTML =
        "Button clicked successfully!";
});
// form validations
document.getElementById("myForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    if (name.trim() === "") {
        document.getElementById("message").innerHTML =
            "Name is required!";
    }
    else {
        document.getElementById("message").innerHTML =
            "Form submitted successfully!";
    }

});
// DOM manipulation
function changeStyle() {

    let element = document.getElementById("heading");

    element.innerHTML = "JavaScript DOM";

    element.style.color = "blue";

    element.style.fontSize = "30px";
}
