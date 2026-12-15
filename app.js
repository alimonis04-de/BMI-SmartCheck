//======= BMI SmartCheck============

// Taking Values from User
let weight = +prompt("ENTER YOUR WEIGHT IN KILOGRAMS - 'kg'" );
let height = +prompt("ENTER YOUR HEIGHT IN METER - 'm'");

let calculation = weight /(height*height)
// console.log(calculation);

// Conditions
if(calculation < 18.5){
    alert("Underweight");
}
else if(calculation >= 18.5 || calculation <= 24.9){
    alert("Normal Weight");
}
else if(calculation >= 25 || calculation <= 29.9 ){
    alert("Overweight");
}
else if(calculation >= 30){
    alert("Obese");
}
else{
    alert("Try Again..!");
}



