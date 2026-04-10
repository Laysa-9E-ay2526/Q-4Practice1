// Using innerHTML
function checkage() {
    let age = document.getElementById("age").ariaValueMax;
    // add number ()
    if (number(age) >= 18   )   {
        document.getElementById("sagot").innerHTML="Status: you're eligible to vote";
    }
    else{
        document.getElementById("sagot").innerHTML="Status: You're still a minor";
    }
}
