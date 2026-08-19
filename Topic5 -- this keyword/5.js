const obj = {
  name: "Ravi",
  sayHi: () => {
    console.log(this.name);
  },
};

obj.sayHi();
//it returns undefined kyunki dekho dhyaan se arrow fn jha call hua waha koi obj ya this hai na 
//toh ye undefined return karega
