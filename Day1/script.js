function showMyMessage(){
    var a=10;
    var b=20;
    var c=true;
    console.log(typeof a);
    console.log(typeof c);
    console.log(a+b);



//in javascript we can redeclare a variable using var,and reasign the value
//var b=20;
//var b=40;
//console.log(b);
//output: 40


//by using let we can reasign the value but we cannot redeclare the variable
// let b=50;
// let b=60;
// console.log(b);
//output: 50

//const is used to declare a variable whose value cannot be changed
// const c=30;
// const c=40;
// console.log(c);
//output: 30

//Datatypes in javascript
//1.Primitives: number,string,boolean,null,undefined,symbol,bigint
//1.Number
    let e=30;
    let d=40;
    console.log(d);
//2.String
    let str="Hello";
    let str1='World';
    let str2=`hii`;
    console.log(typeof str); //output: string
//3.Boolean
    let isTrue=true;
    console.log(isTrue);
    console.log(typeof isTrue); //output: boolean
//4.Null
    let isValid=null;
    let age=27;
    if(age>=18){
     isValid=true;
    }
    console.log(isValid);
    console.log(typeof isValid); //output: object
//5.Undefined
    let isAvailable;
    console.log(isAvailable);
    console.log(typeof isAvailable); //output: undefined
//6.Symbol
    let sym=Symbol("Hello");
    console.log(sym);
    console.log(typeof sym);
    //symbol is a unque and immutable primitive value and may be used as the key of an object property
//7.BigInt
    let bigInt=BigInt(1234567890123456789012345678901234567890);
    console.log(bigInt);
    console.log(typeof bigInt); //output: bigint
    


//2.Non-primitives: object,array,function
//1.Object
    const person={
        name:"John",
        age:25,
        isStudent:false,
        college:"Sri Eswar College of Engineering",
        address:{
            city:"Chennai",
            state:"Tamil Nadu",
        },
        contactNumbers:[9876543210],
    };
    person.college="Sree Eswar College of Engineering"; //edit 
    delete person.isStudent; //delete
    person.isGraduate=true; //add  
    console.log(person.name);
    console.log(person.address.city);
    console.log(person);
    console.log(typeof person); //output: object
//2.Array
    const numbers=[1,2,3,4,5];
    let age1 =new Array(5);
    for(let i=0;i<age1.length;i++){
        console.log(age1[i]);
    }
    //built-in methods of array
    //1.push
    numbers.push(6);
    for(let i=0;i<numbers.length;i++){
        console.log(numbers[i]);
    }
    //2.unshift
    numbers.unshift(0);
    for(let i=0;i<numbers.length;i++){
        console.log(numbers[i]);
    }
    //3.pop
    numbers.pop();
    for(let i=0;i<numbers.length;i++){
        console.log(numbers[i]);
    }
    //4.shift
    numbers.shift();
    for(let i=0;i<numbers.length;i++){
        console.log(numbers[i]);
    }
    //5.includes
    console.log(numbers.includes(3));
    //6.indexOf
    console.log(numbers.indexOf(3));
    //7.slice
    console.log(numbers.slice(1,4));
//3.Function
    //function name(){
    //    console.log("Hello");
    //}
    //name();
    //name();
    //name();

    function add(a,b){
        return a+b;
    }
    let a1=10;
    let b1=20;
    let c1=add(a1,b1);
    console.log(c1);

    function print(a,b){
        return a+" "+b;
    }
    console.log(print("Hello","Dev"));
    //function print(name){
    //    console.log("Hello "+name);
    //}
    //print("Dev");
    //print("Mahi");


    //Arrow function
    const multiply=(a,b)=>{
        return a*b;
    }
    console.log(multiply(10,20));

    const print1=(name)=>{
        console.log("Hello "+name);
    }
    print1("Dev");
    print1("Mahi");

    //callback function
    function greet(name,callback){
        console.log("Hello "+name);
        callback();
    }
    function sayGoodbye(){
        console.log("Goodbye");
    }
    greet("Dev",sayGoodbye);

//Asynchronous programming
    console.log("Task 1");
    setTimeout(()=>{
        console.log("Task 2");
    },2000);
    console.log("Task 3");

    


}