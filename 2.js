function makeAdder(x) {
  return function (y) {
    return x + y;
  };
}
const add5 = makeAdder(5);
console.log(add5(3));
console.log(add5(10));
//ab hua kya kaise sab yhi samjhte haai makeadder me humne 5 pass kiya yaani x ko apna value mila 5 
//ab socho makeadder save kisme hai add5 me aur makeadder return kya kar rha hai i.e. function y ab jo bhi hum add5 me call karte
//hai wo jayega y me 
//yaani 3 pass hua y me toh add hua 8 , then 10+5 = 15