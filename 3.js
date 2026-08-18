function heavy() {
  let bigArray = new Array(1000).fill("data");
  return function () {
    console.log(bigArray.length);
  };
}
const fn = heavy();//iss case me gc na hoga pura theory janne ke liye niche padhe


// Garbage Collection — Basics
// Simple idea: Tumhara computer ke paas limited RAM (memory) hai. Jab bhi tum variable, object, array banate ho, woh memory mein jagah leta hai. Agar sab kuch hamesha memory mein pada rahe, toh ek din memory full ho jaayegi aur program crash ho jaayega.
// Isliye JavaScript engine ke andar ek automatic cleaner hota hai jise Garbage Collector (GC) kehte hain. Iska kaam simple hai:
// "Jo variable/object ab kisi kaam ka nahi hai (koi usko access nahi kar sakta), usse memory se hata do."
// Kaise decide karta hai "kaam ka hai ya nahi"?
// Simple rule: "Reachability" — agar koi variable abhi bhi kisi reachable jagah se access ho sakta hai (jaise ek global variable se, ya ek function jo abhi bhi exist karta hai), toh woh zinda rahega. Agar koi bhi raasta nahi bacha usse pahunchne ka, toh GC use delete kar dega

// Example 1 — normal case (GC hoga):
// js
// function test() {
//   let temp = "hello";
//   console.log(temp);
// }
// test();
// test() khatam ho gaya. Ab 'temp' ko koi access nahi kar sakta
// GC ise turant ya jald hi delete kar dega. Memory free.


//example 2
// function test2() {
//   let temp = "hello";
//   return function() {
//     console.log(temp);
//   };
// }
// const fn = test2();
// test2() khatam ho gaya, LEKIN fn abhi bhi 'temp' ko access kar sakta hai (closure ke through)
// Isliye GC 'temp' ko delete NAHI karega — kyunki woh "reachable" hai fn ke through