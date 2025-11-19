let text = "The Temperature is " +  toCelcius(108) + " Celcius";
console.log(text);

function toCelcius (farenhiet) {
    return (5/9) * (farenhiet-32);
}