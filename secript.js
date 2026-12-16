// letters
const letters = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]



//number
const number = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]


// punctuation marks
const punctuation = ["!", "\"", "#", "$", "%", "&", "'", "(", ")", "*", "+", ",", "-", ".", "/", ":", ";", "<", "=", ">", "?", "@", "[", "\\", "]", "^", "_", "`", "{", "|", "}", "~"];


// input
let input_letter;
let input_number;
let input_punctuation;

document.getElementById("btn").onclick = function () {
    input_letter = parseInt(document.getElementById("input1").value)
    console.log(input_letter)
    const l = document.createElement("img")
    l.src = ("image/true.jpg")
    document.body.appendChild(l)
    l.style.width = "50px"
    l.style.height = "50px"
    l.style.position = "absolute";
    l.style.left = "450px"
    l.style.top = "130px"


    return input_letter

}

document.getElementById("btn2").onclick = function () {
    input_number = parseInt(document.getElementById("input2").value)
    console.log(input_number)
    const n = document.createElement("img")
    n.src = ("image/true.jpg")
    document.body.appendChild(n)
    n.style.width = "50px"
    n.style.height = "50px"
    n.style.position = "absolute";
    n.style.left = "450px"
    n.style.top = "180px"
    return input_number
}

document.getElementById("btn3").onclick = function () {
    input_punctuation = parseInt(document.getElementById("input3").value)
    console.log(input_punctuation)
    const p = document.createElement("img")
    p.src = ("image/true.jpg")
    document.body.appendChild(p)
    p.style.width = "50px"
    p.style.height = "50px"
    p.style.position = "absolute";
    p.style.left = "550px"
    p.style.top = "230px"

    return input_punctuation
}


// pick
function pickMany(arr, count) {
    const copy = [...arr].sort(() => Math.random() - 0.5);
    return copy.slice(0, count);
}




document.getElementById("btn4").onclick = function () {
    let l = pickMany(letters, input_letter)
    let n = pickMany(number, input_number)
    let p = pickMany(punctuation, input_punctuation)
    console.log(l)
    console.log(n)
    console.log(p)
    all = [l] + [n] + [p]
    all_number = input_letter + input_number + input_punctuation
    last = pickMany(all, all_number)
    result = last.join("")
    console.log(all_number)
    console.log(all)
    console.log(result)
    const a = document.createElement("p")
    a.textContent = (`password is: ${result}`);
    a.style.color = "green";
    a.style.position = "absolute"
    a.style.top = "300px"
    a.style.left = "0px"
    a.style.padding = "10px";
    a.style.fontSize = "50px";
    a.style.borderRadius = "8px";
    document.body.appendChild(a)







}
















