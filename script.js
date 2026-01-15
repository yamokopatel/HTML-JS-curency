const EUR = {
    "EUR": 1,
    "GBP": 0.8472,
    "USD": 1.1387,
    "SEC": 10.482,
    "CHF": 0.9084
}

const amountIn = document.getElementById("amountIn");
const convertBtn = document.getElementById("convertBtn");
const curencyOut = document.getElementById("curencyOut");
const amountOut = document.getElementById("amountOut");

function convert(){
    if(amountIn.value == ""){
        alert("Firstly, enter the amount.")
        return;
    }

    let multiplier = EUR[curencyOut.value];
    amountOut.innerText = (amountIn.value * multiplier).toFixed(2);
}

convertBtn.addEventListener('click', convert);