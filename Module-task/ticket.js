let age = 9;
let isStudent = true;
let ticketFee = 800;
let fee;
if(age < 10){
    fee = 0;
}
else if (isStudent === true){
    fee = ticketFee * 50 / 100;
}
else if (age >= 60){
    fee = ticketFee * 15 / 100;
}
else{
    fee = ticketFee;
}
console.log(fee);