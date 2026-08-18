const user2 = {
  name: "Ansh",
  greet() {
    console.log("Hi, " + this.name); // 'this' = jis object se call hua
    // this = "jis object se function call hua, wahi object this ban jaata hai."
  },
};

user2.greet(); // "Hi, Ansh"
//dekho greet dekh ke confuse hoge kaise ye aa gya uss naam ka fn banaya na ye
//es6 me obj ke andar fn bananne ka shprtfand tareeka hai 
//pahle aise hota tha

// const user2 = {
//   name: "Ansh",
//   greet: function () {
//     console.log("Hi, " + this.name);
//   },
// };
// Yahan greet ek key hai, aur uski value ek function hai (normal function expression, function keyword ke saath).