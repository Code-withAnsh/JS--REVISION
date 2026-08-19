//rule2 

const user = {
  name: "Ansh",
  greet() {
    console.log(this.name);
  },
};
const fn = user.greet; // yhi hai rule 2 jaha function ko object se "detach" kar diya
fn(); // undefined!! (ya error)

//this is a special keyword in JavaScript whose value depends on how a function
//  is called, not where it's defined. It refers to the object that is calling the function."