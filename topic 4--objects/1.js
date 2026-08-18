const obj1 = { name: "Ansh", age: 22 }; // object literal (most common)
const obj2 = new Object(); // constructor way (rare use)

const user = { name: "Ansh", "fav-lang": "JS" };

console.log(user.name);         // dot notation — "Ansh"
console.log(user["fav-lang"]);  // bracket notation — "JS" (zaroori jab key mein space/hyphen ho)