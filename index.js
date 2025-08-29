
const submitBtn = document.querySelector("#submit-btn")
let sum ="";

submitBtn.addEventListener('click', function(event){
    event.preventDefault();
    const numEl1 = parseFloat(document.querySelector("[name='num1']").value);
    const numEl2 = parseFloat(document.getElementsByName("num2")[0].value);
    
    const operatorEl = document.querySelector("[name='operation']").value
        
    
    switch(operatorEl) {

        case "add":
            sum = numEl1 + numEl2;
            break;
        case "subtract":
            sum = numEl1 - numEl2;
            break;
        case "multiply": 
            sum = numEl1 * numEl2;
            break;
        case "divide":
            sum = numEl1 / numEl2;
            // sum = num2 !== 0 ? num1 / num2 : "Error: Divide by zero";
            break;
        default:
            return "Invalid operation"
                
    }
    // console.log(sum)
    alert(`Result: ${sum}`)
});
















// const btnEl = document.querySelector("button[type='submit']");
// btnEl.addEventListener("click", function(event) {
//     event.preventDefault();
//     const num1 = parseFloat(document.querySelector("input[name='num1']").value);
//     const num2 = parseFloat(document.querySelector("input[name='num2']").value);
//     const operation = document.querySelector("select[name='operation']").value;
//     let result;

//     switch (operation) {
//         case "add":
//             result = num1 + num2;
//             break;
//         case "subtract":
//             result = num1 - num2;
//             break;
//         case "multiply":
//             result = num1 * num2;
//             break;
//         case "divide":
//             result = num1 / num2;
//             break;
//         default:
//             result = "Invalid operation";
//     }

//     alert(`Result: ${result}`);
// });
