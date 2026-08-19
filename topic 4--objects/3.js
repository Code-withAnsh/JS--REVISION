//ab karte hai kuch questions

//guess the output wiothout run
const obj1 = { x: 10 };
const obj2 = obj1;
obj2.x = 50;
console.log(obj1.x);
console.log(obj2.x);
//— Objects copy nahi hote jab tum = use karte ho.
// Socho aise: obj1 ek ghar ka address hai, const obj2 = obj1 matlab tumne ussi ghar ka address ek doosre kaagaz pe likh liya
// . Ab agar obj2 ke address wale ghar mein jaake rang badal do (obj2.x = 50), toh wahi ghar hai jo obj1 bhi point kar raha 
// hai — dono ek hi ghar dekh rahe hain, do ghar nahi bane.
//toh dono ki value 50 hi rhega
//lekin yaha 
// let a = 10;
// let b = a;
// b = 50;
// console.log(a); // 10 (a untouched — primitives copy by VALUE)
// console.log(b); // 50 
//value alag alag rhegi kya haal hai