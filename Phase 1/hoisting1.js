console.log(a);//undefined
console.log(foo());//yaha per undefined aayega
console.log(b);//undefined

var a = 1;
function foo() {
  return b;//use yaha kar rhe hai toh
}
var b = 2;//isko initialise last me kiye
