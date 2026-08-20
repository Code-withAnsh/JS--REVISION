var x = 1;
if (x) {
  var x = 2;
  console.log(x);
}
console.log(x);
//ab samjho ye jo var hai wo block scope ko ignore kar deta hua
//uske liye {} ka koi mtlb na hai toh pahle humne x=1 se define kiuya var ke through
//lekin phir humne ussi ko var x = 2 kar diya chuki ye {} ko ignore karta hai
//toh ab pahle wale x ki value overwrite hoke 2 ho gyi is case me return hoga 2,2
