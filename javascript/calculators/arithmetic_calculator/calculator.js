let operand = "";
let operator = null;
let current_total  = 0;


function get_output(user_input){
    if(/^\d$/.test(user_input)){
       operand = operand + user_input
    }
    else {
    if (operator == null){
        operator = user_input
        current_total = operand
        operand = ""
    }
    else{
        current_total = calculate(current_total, operator,operand)
        operator = user_input
        operand = ""
}}


    if (user_input === "C"){
        operand = ""
        operator = null
        current_total = 0
    }


    if (user_input === "="){
        if (operand !== "" && operand!== null){
            current_total = calculate(current_total, operator,operand)
            operand = ""
            operator = null


    }}
    return {total:current_total,typing:operand}
};


const ops = {
    "+": (a,b) => a+b,
    "-": (a, b) => a - b,
    "*": (a, b) => a * b,
    "/": (a, b) => a / b,


};


function calculate(a,op, b){
    return ops[op](Number(a),Number(b))


}