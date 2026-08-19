const original = { name: "Ansh", skills: ["JS", "React"] };

// Spread operator se "copy" banayi
const copy = { ...original };

copy.name = "Shivmani";

console.log(original.name); // this give ansh
console.log(copy.name); // and this give shivamni becouse we did the copy