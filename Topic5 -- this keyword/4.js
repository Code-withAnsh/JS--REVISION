// Pehle jo tumne seekha (normal function ka this) — usme rule tha: "call ke waqt dot se pehle kya hai, wahi this."
// Arrow function is rule ko FOLLOW HI NAHI karta. Arrow function ka apna koi this hota hi nahi — jab bhi arrow
// function ke andar this use karo, JS ek dum simple kaam karta hai:
// "Jo function/scope ke ANDAR yeh arrow likha gaya hai, uska this jo bhi hai — wahi utha lo. Copy-paste kar do."
// Arrow function khud kabhi nahi poochta "mujhe kisne call kiya" — woh sirf poochta hai "main kahan likha gaya hoon,
//  wahan ka this kya tha?"
const arrowFn = () => {
  console.log(this);
};
arrowFn();
//yaha arrow fn ek dum top level per likha gya yaha ka this
//window hai toh ye pura window object return karega
