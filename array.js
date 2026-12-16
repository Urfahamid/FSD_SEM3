// const person={
//     name:"Arvind",
//     age:23,
//     greeting:function(){
//         console.log(`My name is ${person.name} and my age is ${person.age}`);
//     }
// };
// person.greeting();
// person.name="Vikas";
// person.age=26;
// person.greeting();
function show(){
    console.log(this===window);
}
show()
window.show();