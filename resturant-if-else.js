const age = 20;
const price = 100;
if(age <= 17){
    console.log("You can eat free");
}
else if(age > 60){
    const discount = price * 20 / 100; //20% discount
    const payAmount = price - discount;
    console.log(payAmount);
}
else{
    console.log("You can it for full amount");
}