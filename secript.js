const letters = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];





function random_letters(a){
for(i=0;i<a;i++){
    const random=Math.floor(Math.random()*letters.length)
    const chose=letters[random]
    console.log(chose)

}}
random_letters(4)