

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
