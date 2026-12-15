// letters
const letters = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];

function random_letters(a){
for(i=0;i<a;i++){
    const random=Math.floor(Math.random()*letters.length)
    const generating=letters[random]
    console.log(generating)
    return generating

}}


//number
const number=["0","1","2","3","4","5","6","7","8","9"]
function random_number(a){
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
   const random=Math.floor(Math.random()*punctuation.length)
   const generating=punctuation[random]
   console.log(generating)
   return generating
}}


// input
let input_letter;
let input_number;
let inpit_punctuation;

document.getElementById("btn").onclick=function(){
    input_letter=document.getElementById("input1").value
    console.log(input_letter)
    return input_letter



}

document.getElementById("btn2").onclick=function(){
    input_number=document.getElementById("input2").value
    console.log(input_number)
    return input_number
}

document.getElementById("btn3").onclick=function(){
    inpit_punctuation=document.getElementById("input3").value
    console.log(inpit_punctuation)
    return inpit_punctuation
}



function pickMany(arr, count) {
  const copy = [...arr].sort(() => Math.random() - 0.5);   
  return copy.slice(0, count);                              
}














document.getElementById("btn4").onclick=function(){
    let l=random_letters(input_letter)
    let n=random_number(input_number)
    let p=random_punctuation(inpit_punctuation)
    all=[l,n,p]
    console.log(l,n,p)
    console.log(all)
    
    for (i=0;i!==all.length;i++){
        random=Math.floor(Math.random()*all.length)
        A=all[random]
    }
    
    
    return all
    
    
  
    
    
    


    
   
 
}

