const buttonvalues = [
    "AC", "+/-","%","/",
    "7","8","9","x",
    "4","5","6","-",
    "1","2","3","+",
    "0",".","="
];
const display = document.getElementById("display");

//A+B, A*B,A-B,A/B
let A = 0;
let operator = null;
let B = null;

function clearAll(){
    A=0;
    operator = null;
    B = null;
}

const rightSymbols = ["/","+" ,"x","-","="];
const topSymbols = ["AC","+/-","%"];

for (let i = 0; i < buttonvalues.length; i++) {
    let value = buttonvalues[i];
    let button = document.createElement("button");
    button.innerText = value;

    //styling button colors
    if (value == "0") {
        button.style.width = "200px";
        button.style.gridColumn = "span 2";
    }

    if (rightSymbols.includes(value)) {
        button.style.backgroundColor = "#FF9500";
    } else if (topSymbols.includes(value)) {
        button.style.backgroundColor = "#D4D4D2";
        button.style.color = "#1C1C1C";
    }
    
    //process button clicks
    button.addEventListener("click", function() {
        if (value === "=") {
            if (A !== null && operator !== null) {
                B = display.value;
                let numA = Number(A);
                let numB = Number(B);
                
                if (operator === "/") {
                    display.value = numB === 0 ? "Error" : numA / numB;
                }
                else if (operator === "x") {
                    display.value = numA * numB;
                }
                else if (operator === "-") {
                    display.value = numA - numB;
                }
                else if (operator === "+") {
                    display.value = numA + numB;
                }
                clearAll();
            }
        } else if (rightSymbols.includes(value)) {
            operator = value;
            A = display.value;
            display.value = "";
        } else if (topSymbols.includes(value)) {
            if (value === "AC") {
                clearAll();
                display.value = "0";
            } else if (value === "+/-") {
                if (display.value !== "" && display.value !== "0") {
                    if (display.value[0] === "-") {
                        display.value = display.value.slice(1);
                    } else {
                        display.value = "-" + display.value;
                    }
                }
            } else if (value === "%") {
                display.value = Number(display.value) / 100;
            }
        } else {
            if (value === ".") {
                if (!display.value.includes(".")) {
                    display.value += value;
                }
            } else if (display.value === "0") {
                display.value = value;
            } else {
                display.value += value;
            }
        }
    });

    //add button in calculator
    document.getElementById("buttons").appendChild(button);
}