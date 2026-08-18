function outer() {
  let count = 0;
  function inner() {
    count++;
    console.log(count);
  }
  return inner;
}
const counter1 = outer();// step2 - pahle count = 0 tha
const counter2 = outer();//aur yaha bhi 0 hi tha, dono alag alag closure hai, dono ka apna count variable hai
counter1();//ab ek closure ke andar count 1 ho gaya, aur console.log karega 1
counter1();//ab ek closure ke andar count 2 ho gaya, aur console.log karega 2
counter2();//ab dusre closure ke andar count 1 ho gaya, aur console.log karega 1
//step 1 -ye return karega 1,2,1 deekho ab upar