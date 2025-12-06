var age = +prompt("Enter your age");
var membership = prompt("Enter your membership type \nGold \nSilver \nNone");

if (age < 18 && membership == "Gold") {
    console.log('You get a 10% discount');

}else if (age > 18 && membership == "Gold") {
    console.log('You get a 10% discount');

} else if (age < 18 && membership == "Silver") {
    console.log('You get a 5% discount');

} else if (age > 18 && membership == "Silver") {
    console.log('You get a 5% discount');

}else if (age > 18 && membership == "None") {
    console.log('You get no discount');

}else if (age < 18 && membership == "None") {
    console.log('You get no discount');
}