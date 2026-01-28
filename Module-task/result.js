let myResult = 80;
let friendResult = 45;
if(myResult >= 80){
    if(friendResult >= 80){
        console.log("Go for a lunch")
    }
    else if (friendResult < 80 && friendResult >= 60){
        console.log("Good luck next time");
    }
    else if (friendResult < 60 && friendResult >= 40){
        console.log("Message unseen");
    }
    else{
        console.log("Block kha");
    }
}
else{
    console.log("Go to home sleep and act sad");
}