//rule 3 Arrow function → apna this nahi hota
// Arrow function surrounding (lexical) scope ka this utha leta hai — jaise waha likha hi nahi, bas outer se copy kar liya.
const user = {
  name: "Ansh",
  greet: () => {
    console.log(this.name);
  },
};
user.greet(); // undefined — kyunki arrow ka 'this' object nahi, bahar ka (global) this hai



// Sabse pehle ek cheez samjho: Normal function jab call hota hai, tabhi decide hota hai 
// uska this kya hoga (call ke tareeke se — dot lagake, ya plain, ya call/apply se).
// Arrow function bilkul alag hai — usका this call hone pe decide hi nahi hota. Arrow 
// function khud ka this banata hi nahi. Woh bas apne aas-paas (jahan woh likha gaya hai) 
// ka this copy-paste kar leta hai — jaise wahan koi naya this hai hi nahi, seedha bahar wala use kar lo.