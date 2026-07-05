const button = document.getElementById("calculate");

button.addEventListener("click", function(){

    let marks = Number(document.getElementById("marks").value);

    let grade = "";
    let result = "";

    if(marks >= 90 && marks <= 100){
        grade = "A";
        result = "Pass";
    }

    else if(marks >= 75){
        grade = "B";
        result = "Pass";
    }

    else if(marks >= 60){
        grade = "C";
        result = "Pass";
    }

    else if(marks >= 0){
        grade = "D";
        result = "Fail";
    }

    else{
        grade = "Invalid Marks";
        result = "";
    }

    document.getElementById("grade").textContent = "Grade : " + grade;
    document.getElementById("result").textContent = "Result : " + result;

});