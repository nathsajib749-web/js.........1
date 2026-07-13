// even or odd
function checkNumber() {
    let number = document.getElementById("number").value;

    if (number === "") {
        document.getElementById("result").innerText = "enter your valid number!";
        return;
    }

    number = Number(number);

    if (number % 2 === 0) {
        document.getElementById("result").innerText = number + " is Even";
    } else {
        document.getElementById("result").innerText = number + " is Odd";
    }
}


// multiplication table 
let number = Number(prompt("enter your valid no"));

for (let i = 1; i <= 10; i++) {
    console.log(number + " x " + i + " = " + number * i);
}


// result 
function checkResult(){

    let mark = Number(document.getElementById("mark").value);

    let grade, gpa, result;

    if(mark<0 || mark>100){
        document.getElementById("result").innerHTML="Invalid Marks";
        return;
    }

    if(mark>=80){
        grade="A+";
        gpa="5.00";
        result="PASS";
    }
    else if(mark>=70){
        grade="A";
        gpa="4.00";
        result="PASS";
    }
    else if(mark>=60){
        grade="A-";
        gpa="3.50";
        result="PASS";
    }
    else if(mark>=50){
        grade="B";
        gpa="3.00";
        result="PASS";
    }
    else if(mark>=40){
        grade="C";
        gpa="2.00";
        result="PASS";
    }
    else if(mark>=33){
        grade="D";
        gpa="1.00";
        result="PASS";
    }
    else{
        grade="F";
        gpa="0.00";
        result="FAIL";
    }

    document.getElementById("result").innerHTML =
    `Marks: ${mark}<br>
    Grade: ${grade}<br>
    GPA: ${gpa}<br>
    Result: ${result}`;
}
