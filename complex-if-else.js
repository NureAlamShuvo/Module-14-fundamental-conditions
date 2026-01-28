const price = 1500;
if(price >= 2000){
    const discount = price * 10 / 100;  //10% discount
    const payAmount = price - discount;
    console.log(payAmount);
}
else if(price > 1000){
    const discount = price * 5 / 100; //5% discount
    const payAmount = price - discount;
    console.log(payAmount);
}
else{
    console.log(price);
}
