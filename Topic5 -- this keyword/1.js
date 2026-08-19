//rule 1 //greet as a fn hi define karne ka tareeka hai obj me aise

const user = {
  name: "Ansh",
  greet() {
    console.log(this.name);
  },
};
user.greet(); // "Ansh" — kyunki 'user.' se call hua
