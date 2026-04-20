let obj={
    name:"John",
    age:30,
    city:"New York"
}

let check1=JSON.stringify(obj)
console.log(check1)
let check2=JSON.parse(check1)
console.log(check2)
console.log("check2",check2.name)
// console.log("obj",obj)
// console.log("obj.name",obj.name)
// let check1=JSON.stringify(obj);
// console.log("check1",check1)
// console.log("check1.name",check1["name"])
// console.log(obj)
// console.log(check1);