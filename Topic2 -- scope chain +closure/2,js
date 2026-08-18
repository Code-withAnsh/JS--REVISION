for (var i = 1; i <= 3; i++) {
  setTimeout(() => console.log(i), 1000);
}
// 4, 4, 4 prints (not 1,2,3)

// Sabse important cheez samjho pehle: var ka scope function-scoped hota hai, loop ka har iteration apna alag i nahi banata. Poore loop mein sirf ek hi i hota hai — memory mein ek hi jagah, jise har iteration reuse karta hai.

// Step by step:

// i = 1 → setTimeout schedule hota hai (yeh turant console.log nahi karta, 1000ms baad karega — yaad rakho, JS abhi callback ko sirf "record" kar raha hai, run baad mein hoga)
// i = 2 → same i variable update hota hai, dusra setTimeout schedule hota hai
// i = 3 → same i phir update, teesra setTimeout schedule hota hai
// Loop condition check: i = 4 → 4 <= 3 false, loop ruk jaata hai. Ab i ki final value 4 hai.
// 1000ms baad — jab teeno callbacks actually run hote hain, tab woh i ko dekhte hain. Lekin i toh ab sirf ek hi variable hai (function-scoped), aur uski current value 4 hai (loop khatam hote waqt jo set hui).

// Toh teeno callbacks same i ko point kar rahe hain (closure ne is single i ko "yaad" rakha hai, uski value ko nahi — reference ko). Jab woh run hote hain, i already 4 ban chuka hota hai.

// Isliye: 4, 4, 4

// let wala case — kyun 1, 2, 3 aata hai
// js
// for (let i = 1; i <= 3; i++) {
//   setTimeout(() => console.log(i), 1000);
// }

// Key difference: let block-scoped hai. JS engine har iteration ke liye ek naya i banata hai (behind the scenes) — jaise ek fresh copy har baar.

// Iteration 1: naya i banta hai jiski value 1 — is i ko closure capture karta hai apne setTimeout callback mein
// Iteration 2: naya i banta hai jiski value 2 — alag i, alag memory, apna khud ka closure
// Iteration 3: phir naya i banta hai value 3 ke saath

// Toh ab teeno setTimeout callbacks teen alag-alag i variables ko point kar rahe hain, na ki ek shared i ko.

// Isliye: 1, 2, 3

// Ek line mein yaad rakhne ka tareeka: var = ek hi box, sabne usi box ko point kiya, box ki final value dekhi. let = har iteration ka apna naya box, closure ne apna-apna box pakड़ rakha hai.

// Ab batao — clear hua? Agar haan, ek chhota follow-up doonga taaki confirm ho jaye concept pakka baith gaya.



for (let i = 1; i <= 3; i++) {
  setTimeout(() => console.log(i), 1000);
}
// 1,2,3 prints fixed with let