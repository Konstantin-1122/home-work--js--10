//Завдання для Math.min та Math.max:

//1
function number(num, num2){
     return Math.min(num, num2);
}
alert(number(3,7));


let a = Number(prompt('Введите число-1'));
let b = Number(prompt('Введите число-2'));

function number2(a,b){
    return Math.max(a,b);
}
alert(number2(a,b));


//2 Завдання для Math.pow:

function math(num1, num2){
    return Math.pow(num1, num2);
}
console.log(math(2,5));

function math(num1, num2){
    return num1 ** num2;
}
console.log(math(2,5));


//3
//Завдання для Math.floor та Math.ceil:
console.log('--------');

function floorFun(num){
    return Math.floor(num);
}

console.log(floorFun(8.45));



function ceilFun(num){
    return Math.ceil(num);
}
console.log(ceilFun(5.45));


//4
//Завдання для Date.getYear:
console.log('--------');

function getBirthYear(age){
    return new Date().getFullYear() - age;
}

console.log(getBirthYear(25));

//Завдання для Date.toLocaleString:



console.log('--------');
let data = new Date();
console.log(data);
let dataString = data.toLocaleString();
console.log(dataString);



//Завдання для String.split та toUpperCase:
console.log('--------');

let string = "Доброе утро, добрый день, доброго вечера";
console.log(string);
let stringmas  = string.split(" ");
let stringMap = stringmas.map( x => x.toUpperCase());
console.log(stringMap);



/*Написати гру "Камінь, ножниці, папір"  
дані користувач отримує через prompt, 
а результат гри виводити використовуючи alert*/



let user = prompt("камень, ножницы, бумага").toLowerCase();

let arrValue = ["камень", "ножницы", "бумага"];

let comp = arrValue[Math.floor(Math.random() * 3)];





if(user === comp) {
   alert('ничья'+ comp);
}else if(
    (user === "ножницы" && comp === "бумага")||
    (user === "бумага" && comp === "камень")||
    (user === "камень" && comp === "ножницы")
)
    {
     alert("ты выграл!!!")
          
}else if(
    (comp === "ножницы" && user === "бумага")||
    (comp === "бумага" && user === "камень")||
    (comp === "камень" && user === "ножницы")
){
        alert("компьютер выграл :(");
}else{
     alert('не правельный вод');
};

// как лучше освоить весь материал. Посоветуйте пожалуста, потому что изучая новый материал забывается старый и как лучше изучать материал и закреплять ???? 
// СПАСИБО)