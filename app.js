const display = document.querySelector("#output")

let firstNumber = ""
let secondNumber = ""
let Operator = ""


const calculate = () =>{

    secondNumber = display.value

    let num1 = Number(firstNumber)
    let num2 = Number(secondNumber)
    let result

    switch (Operator) {
    case  "+":
            result = num1 + num2
            break;
    case  "-":
            result = num1 - num2
            break;
    case  "*":
            result = num1 * num2
            break;
    case  "/":
        if (num2 === 0) {
            display.value =  "Cannot divide"
            return
        }
        result = num1 / num2
            break;
    case  "%":
        if (num2 === 0) {
            display.value =  "Cannot divide"
            return
        }
            result = num1 % num2
            break;                        
        default:
            return;
    }
    display.value = result
     firstNumber = result
     secondNumber = ""
     Operator = ""
}



const chooseOperator = (op) =>{
     if (display.value === "") return;
    firstNumber = display.value;
    Operator = op;
    display.value = "";
}

const appendValue = (num) =>{
    display.value += num
}


const deleteLast = () =>{
    display.value = display.value.slice(0,-1)
}

const clearDisplay = ()=>{
     display.value = ""
    firstNumber = ""
    secondNumber = ""
    Operator = ""
}