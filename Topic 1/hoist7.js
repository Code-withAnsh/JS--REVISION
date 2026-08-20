for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
// Sahi — 3 3 3 print hoga (teen baar 3).
// Quick reasoning bolo: var i sirf ek hi variable hai poore
// loop ke liye (function/global scope, block scope nahi). Loop
//  khatam hone tak i increment hoke 3 ho jaata hai, tab jaake i < 3
//   false hota hai aur loop rukta hai. setTimeout ke callbacks tab
//   tak queue mein wait karte hain — jab woh actually run hote
//   hain (event loop macrotask phase mein), loop already khatam
//    ho chuka hota hai aur i ki final value (3) hi bachi hoti hai.
//     Teeno callbacks same i ko reference karte hain, isliye teeno 3
//     print karte hain.
//agar var ke jaghah let hota toh print hota 0,1,2
// let ke saath for-loop ek special behavior follow karta hai jise "per-iteration binding" kehte hain (ECMAScript spec mein explicitly defined hai). Har iteration ke end pe, JS engine current i ki value copy karke ek naya binding (naya i) create karta hai next iteration ke liye — jaise:

// iteration 1: naya i created, value = 0 → setTimeout isi copy ko capture karta hai
// iteration 2: naya i created, value = 1 (copied from previous) → setTimeout naye copy ko capture karta hai
// iteration 3: naya i created, value = 2 → ...
