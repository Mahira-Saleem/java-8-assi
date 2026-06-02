var city = prompt("Enter your city name:");
if (city === "Karachi") {
    document.write("Welcome to city of lights<br>");
}
if (city === "karachi") {
    document.write("Welcome to city of lights<br>");
}

var gender = prompt("Enter your gender (male/female)");
if (gender === "male") {
    document.write("Good Morning Sir.<br>");
}
if (gender === "female") {
    document.write("Good Morning Ma’am.<br>");
}

var signalColor = prompt("Enter traffic signal color (Red, Yellow, Green):");
if (signalColor === "Red") {
    document.write("Must Stop<br>");
}
if (signalColor === "Yellow") {
    document.write("Ready to move<br>");
}
if (signalColor === "Green") {
    document.write("Move now<br>");
}

var fuel = prompt("Enter remaining fuel in car (in litres):");
if (fuel < 0.25) {
    document.write("Please refill the fuel in your car<br>");
}

var sub1 = prompt("Enter marks for Subject Math:");
var sub2 = prompt("Enter marks for Subject Urdu:");
var sub3 = prompt("Enter marks for Subject S.S.T:");
var totalMarks = prompt("Enter Total Marks:");

var obtainedMarks = Number(sub1) + Number(sub2) + Number(sub3);
var percentage = (obtainedMarks / totalMarks) * 100;

var grade;
var remarks;

if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
} else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
} else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
} else {
    grade = "Fail";
    remarks = "Sorry";
}

document.write("<h1>Marks Sheet</h1>");
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks + "<br>");

var secretNum = 7;
var userGuess = prompt("Guess the secret number (from 1 to 10):");

if (Number(userGuess) === secretNum) {
    document.write("Bingo! Correct answer<br>");
}
if (Number(userGuess) + 1 === secretNum) {
    document.write("Close enough to the correct answer<br>");
}


var num = prompt("Enter a number:");
if (num % 3 === 0) {
    document.write("The number is divisible by 3<br>");
}

var number = prompt("Enter a number to check Even or Odd:");
if (number % 2 === 0) {
    document.write("The number is an Even number<br>");
} else {
    document.write("The number is an Odd number<br>");
}

var temp = prompt("Enter today's temperature:");
if (temp > 40) {
    document.write("It is too hot outside.<br>");
} else if (temp > 30) {
    document.write("The Weather today is Normal.<br>");
} else if (temp > 20) {
    document.write("Today’s Weather is cool.<br>");
} else if (temp > 10) {
    document.write("OMG! Today’s weather is so Cool.<br>");
}


var firstNum = prompt("Enter first number:");
var secondNum = prompt("Enter second number:");
var operation = prompt("Enter operation ( +, -, *, /, % ):");

var result;

if (operation === "+") {
    result = Number(firstNum) + Number(secondNum);
} else if (operation === "-") {
    result = firstNum - secondNum;
} else if (operation === "*") {
    result = firstNum * secondNum;
} else if (operation === "/") {
    result = firstNum / secondNum;
} else if (operation === "%") {
    result = firstNum % secondNum;
}


document.write("Result: " + result + "<br>");

//   ..........................

var input = prompt("Enter any character (number or letter):");

var code = input.charCodeAt(2);

if (code >= 48 && code <= 57) {
    document.write("The input is a Number.<br>");
} else if (code >= 65 && code <= 90) {
    document.write("The input is an Uppercase letter.<br>");
} else if (code >= 97 && code <= 122) {
    document.write("The input is a Lowercase letter.<br>");
} else {
    document.write("The input is a special character.<br>");
}

var num1 = prompt("Enter first integer:");
var num2 = prompt("Enter second integer:");

var n1 = Number(num1);
var n2 = Number(num2);

if (n1 > n2) {
    document.write("The larger number is: " + n1 + "<br>");
} else if (n2 > n1) {
    document.write("The larger number is: " + n2 + "<br>");
} else {
    document.write("Both numbers are equal.<br>");
}



    var correctPassword = "123";
    var userPassword = prompt("Please enter your password:");

    if (userPassword === "" || userPassword === null) {
            document.write("Please enter your password<br>");
    } else if (userPassword === correctPassword) {
            document.write("Correct! The password you entered matches the original password.<br>");
    } else {
        document.write("Incorrect password" +"<br>");
    }

    var hour = 13; 
    if (hour < 18) { 
    greeting = "Good day"; 
    } else { 
    greeting = "Good evening"; 
    }
        document.write("Greeting output: " + greeting + "<br>");

var time = prompt("Enter hour only (0 to 23):");
var t = Number(time);

if (t < 12) {
    document.write("Good morning<br>");
} else if (t < 17) {
    document.write("Good afternoon<br>");
} else if (t < 21) {
    document.write("Good evening<br>");
} else if (t <= 23) {
    document.write("Good night<br>");
} else {
    document.write("Invalid time!<br>");
}
