// question -- attachHandlers() ek hi baar call hota hai aur khatam ho jaata hai. Lekin button ko jitni baar click karo, clicks count sahi badhta rehta hai (1, 2, 3...).
// Batao — clicks variable ka lifecycle kya hai? attachHandlers() khatam hone ke baad bhi clicks zinda kaise reh raha hai, aur kaun use "hold" kar raha hai memory mein?
function attachHandlers() {
  let clicks = 0;
  document.getElementById("btn").addEventListener("click", function () {
    clicks++;
    console.log("Clicked", clicks, "times");
  });
}
attachHandlers();
