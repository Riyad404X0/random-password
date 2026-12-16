// input
let input_letter;
let input_number;
let input_punctuation;

document.getElementById("btn").onclick=function(){
    input_letter=parseInt(document.getElementById("input1").value)
    console.log(input_letter)

    return input_letter

}

document.getElementById("btn2").onclick=function(){
    input_number=parseInt(document.getElementById("input2").value)
    console.log(input_number)
    
    return input_number
}

document.getElementById("btn3").onclick=function(){
    input_punctuation=parseInt(document.getElementById("input3").value)
    console.log(input_punctuation)
   
    return input_punctuation
}



function pickMany(arr, count) {
  const copy = [...arr].sort(() => Math.random() - 0.5);   
  return copy.slice(0, count);                              
}




document.getElementById("btn4").onclick=function(){
    let l=pickMany(letters,input_letter)
    let n=pickMany(number,input_number)
    let p=pickMany(punctuation,input_punctuation)
    console.log(l)
    console.log(n)
    console.log(p)
  
  

}














// letters
const letters = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]

function random_letters(a){
for(i=0;i<a;i++){
    const random=Math.floor(Math.random()*parseInt(letters.length))
    const generating=letters[random]
    console.log(generating)
    return generating

}}


//number
const number=["0","1","2","3","4","5","6","7","8","9"]
function random_number(){
for(i=0;i<a;i++){
   const random=Math.floor(Math.random()*number.length)
   const generating=number[random]
   console.log(generating)
   return generating


}}
 
// punctuation marks
const punctuation = ["!", "\"", "#", "$", "%", "&", "'", "(", ")", "*", "+", ",", "-", ".", "/", ":", ";", "<", "=", ">", "?", "@", "[", "\\", "]", "^", "_", "`", "{", "|", "}", "~"];
function random_punctuation(a){
for(i=0;i<a;i++){
   const random=Math.floor(Math.random()*parseInt(punctuation.length))
   const generating=punctuation[random]
   console.log(generating)
   return generating
}}


