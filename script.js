//your JS code here. If required.
console.log("JavaScript connected!");
const number=document.getElementById("numb")
const button=document.getElementById("but")

button.addEventListener("click",function(event){
    alert(number.innerText);
    number.innerText = Number(number.innerText) + 1;
    
})
