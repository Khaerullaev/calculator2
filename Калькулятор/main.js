const screen = document.querySelector(".screen")

//1
const b = document.getElementById("btn-acaunt")
const c = document.getElementById("btn-delish")
const v = document.getElementById("btn-lolikot")
const q = document.getElementById("btn-open")

//2
const ga = document.getElementById("baton")
const gal = document.getElementById("burger")
const gu = document.getElementById("popklir")
const guli = document.getElementById("miniven")

//3
const sa = document.getElementById("shora")
const sal = document.getElementById("bosin")
const su = document.getElementById("dolda")
const suli = document.getElementById("korking")

//4
const li = document.getElementById("shiva")
const lial = document.getElementById("stali")
const liu = document.getElementById("dota")
const liul = document.getElementById("uspex")

//5
const varkraft = document.getElementById("udacha")
const tinker = document.getElementById("mnenia")
const limker = document.getElementById("bigsmok")
const lok = document.getElementById("ronaldostoaki")

function clearScreen() {
    screen.textContent = "";
}
b.onclick = function() {
    clearScreen();
    screen.textContent = "0";
}
c.addEventListener("click", function() {
    let num = screen.textContent;
    let result;
    result = num.slice(0, num.length-1);
    
    screen.textContent = result;
});


// 1 do 9

li.addEventListener("click", function() {
    if (screen.textContent == "0") {
        screen.textContent = "";
    };
    screen.textContent += "1";
});

lial.addEventListener("click", function() {
    if (screen.textContent == "0") {
        screen.textContent = "";
    };
    screen.textContent += "2";
});

liu.addEventListener("click", function() {
    if (screen.textContent == "0") {
        screen.textContent = "";
    };
    screen.textContent += "3";
});

sa.addEventListener("click", function() {
    if (screen.textContent == "0") {
        screen.textContent = "";
    };
    screen.textContent += "4";
});

sal.addEventListener("click", function() {
    if (screen.textContent == "0") {
        screen.textContent = "";
    };
    screen.textContent += "5";
});

su.addEventListener("click", function() {
    if (screen.textContent == "0") {
        screen.textContent = "";
    };
    screen.textContent += "6";
});

ga.addEventListener("click", function() {
    if (screen.textContent == "0") {
        screen.textContent = "";
    };
    screen.textContent += "7";
});

gal.addEventListener("click", function() {
    if (screen.textContent == "0") {
        screen.textContent = "";
    };
    screen.textContent += "8";
});

gu.addEventListener("click", function() {
    if (screen.textContent == "0") {
        screen.textContent = "";
    };
    screen.textContent += "9";
});

limker.addEventListener("click", function() {
    if (!screen.textContent.includes(".")) {
        screen.textContent += "."
    }
});

// + -

let num1;
let op;

liul.addEventListener("click", function() {
    num1 = +screen.textContent;
    screen.textContent = "0";

op = "plus";
});

suli.addEventListener("click", function() {
    num1 = +screen.textContent;
    screen.textContent = "0";

    op = "minus";
});


// * /


guli.addEventListener("click", function() {
    num1 = +screen.textContent;
    screen.textContent = "0";
    op = "mult";
});

q.addEventListener("click", function() {
    num1 = +screen.textContent;
    screen.textContent = "0";
    op = "div";
});



v.addEventListener("click", function() {
    let num = +screen.textContent;
    screen.textContent = num / 100;
    screen.textContent = result;
});





lok.addEventListener("click", function() {
    let num2 = +screen.textContent;
    let result;
    console.log("Works", op);
    if (op === "plus"){
        result = num1 + num2
    }else if (op === "minus"){
        result = num1 - num2
    }else if (op === "mult") {
        result = num1 * num2
    }else if (op === "div") {
        result = num1 / num2
    }
    screen.textContent = result;
});


varkraft.addEventListener("click", function() {
    let num = screen.textContent;
    let result;
    if (num > 0){
        result = "-" + num;
    } else if (num < 0){
        result = num.slice(1);
    }

    screen.textContent = result;
});