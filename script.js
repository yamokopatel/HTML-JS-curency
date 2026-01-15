const curencies = {
    "EUR": {"EUR": 1, "GBP": 0.8472, "USD": 1.1387, "SEC": 10.482, "CHF": 0.9084},
    "GBP": {"EUR": 1.127, "GBP": 1, "USD": 1.2834, "SEC": 11.814, "CHF": 1.0238},
    "USD": {"EUR": 0.842, "GBP": 0.7132, "USD": 1, "SEC": 8.8247, "CHF": 0.7647},
    "SEC": {"EUR": 0.091, "GBP": 0.0777, "USD": 0.1045, "SEC": 1, "CHF": 0.0833},
    "CHF": {"EUR": 1.047, "GBP": 0.8869, "USD": 1.1921, "SEC": 10.973, "CHF": 1}
};

const curencyIn = document.getElementById("curencyIn");
const amountIn = document.getElementById("amountIn");
const convertBtn = document.getElementById("convertBtn");
const curencyOut = document.getElementById("curencyOut");
const amountOut = document.getElementById("amountOut");

function convert(){
    if(amountIn.value == ""){
        alert("Firstly, enter the amount.")
        return;
    }

    let multiplier = curencies[curencyIn.value][curencyOut.value];
    amountOut.innerText = (amountIn.value * multiplier).toFixed(2);
}

convertBtn.addEventListener('click', convert);