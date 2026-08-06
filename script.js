let currentInput = "";
let previousInput = "";
let operator = null;


const display = document.getElementById("display");

const buttons = document.querySelectorAll("button");


buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.textContent;


        if(!isNaN(value) || value === "."){
            
            if(value === "." && currentInput.includes(".")) return;
            
             currentInput += value;

            display.value = currentInput;

        }
       
        else if(value === "+" || value === "-" || value === "×" || value === "÷"){

            chooseOperator(value);

        }

        else if(value === "="){

            calculate();

        }
        else if(value === "C"){

    clearCalculator();

}
else if(value === "DEL"){

    deleteNumber();

}

    });

});

function chooseOperator(selectedOperator) {

    if (currentInput === "") return;

    // If there's already a calculation waiting, solve it first
    if (previousInput !== "" && operator !== null) {
        calculate();
    }

    previousInput = currentInput;
    operator = selectedOperator;
    currentInput = "";
}
function calculate(){

    let result;


    const num1 = Number(previousInput);
    const num2 = Number(currentInput);


    if(operator === "+"){
        result = num1 + num2;
    }

    else if(operator === "-"){
        result = num1 - num2;
    }

    else if(operator === "×"){
        result = num1 * num2;
    }

   else if(operator === "÷"){

    if(num2 === 0){

        display.value = "Cannot divide by zero";

        currentInput = "";
        previousInput = "";
        operator = null;

        return;

    }

    result = num1 / num2;

}


    display.value = result;


    currentInput = result.toString();

    previousInput = "";

    operator = null;

}
function clearCalculator(){

    currentInput = "";
    previousInput = "";
    operator = null;

    display.value = "";

}

function deleteNumber(){

    currentInput = currentInput.slice(0, -1);

    display.value = currentInput;

}
document.addEventListener("keydown", handleKeyboard);

function handleKeyboard(event) {

    if (!isNaN(event.key)) {

        currentInput += event.key;

        display.value = currentInput;

    }
if (event.key === "Backspace") {

    currentInput = currentInput.slice(0, -1);

    display.value = currentInput;
}
if (event.key === ".") {

    if (!currentInput.includes(".")) {

        currentInput += ".";

        display.value = currentInput;

    }
 
}

if (event.key === "+") {
    chooseOperator("+");
}

if (event.key === "-") {
    chooseOperator("-");
}

if (event.key === "*") {
    chooseOperator("×");
}

if (event.key === "/") {
    event.preventDefault();
    chooseOperator("÷");
}

if (event.key === "Enter" || event.key === "=") {
    calculate();
}
 if (event.key === "c" || event.key === "C") {
    clearCalculator();

}

}


