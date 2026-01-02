/*console.log("hello world")
console.error("errorrrr!!")
console.warn("warning!!!")
alert("pls go")
document.write("welcome to js")

const pi=3.14
console.log(typeof(pi))
console.log(pi) 

var myName = "Ananya"

let profession = "student"
profession = " clg student"
console.log(profession)

var myName = "abcd"
console.log(myName) //overwrites

let profession = "intern" 

console.log(2**5) 

let a =2
a+=3 //a=a+3
console.log(a) 

let flag1 = true
let flag2 = false
console.log(flag1 || flag2)
console.log(flag1 && flag2)
console.log(!flag1)
console.log(flag1 == flag2) 

let c = 10
let d = "10"
console.log(c==d) //will give true as the value is compared

console.log(c===d) // value and type comparison 

let x=10
let y=20
if(x>y)
{
    console.log(`${x} is greater than ${y}`)
}
else if(x<y)
{
    console.log(`${x} is less than ${y}`)
}
else
{
    console.log(`equal`)
}

let time = new Date().getHours()
if(time<12 && time> 3)
{
    console.log(`GOOD MORNING`)
}
else if(time>12 && time<15)
{
    console.log(`GOOD AFTERNOON`)
}
else if(time>15 && time <19)
{
    console.log(`GOOD EVENING`)
}
else
{
    console.log(`GOOD NIGHT`)
}




//OBJECTS

let student = {
    name: "Ananya",
    age: 21,
    hobby: "sleeping"
}
console.log(student.name)

//ARRAYS
let seasons = ['summer','winter','autumn','spring','monsoon']
//console.log(seasons,seasons[0],seasons[1],seasons.length)
for(let i=0;i<=seasons.length;i++) //undefined is a data type in javascript
{
    console.log(seasons[i])
}

//FUNCTIONS
function SumofEven(n)
{
    let sum =0
   for(let i=0;i<=n;i++)
   {
      if(i%2==0){
      sum += i;
      }
   }
   //console.log(sum)
   return sum
}
let n = 50
const res = SumofEven(n)
console.log(res)

function vote(n)
{
    let eli
    if(n>18)
    {
        //eli = true
        eli = "can vote"
    }
    else
    {
        eli = false
    }
    return eli
}

let n = 50
const c = vote(n)
/*const res = vote(n)
if(res == true)
{
    console.log("can vote")
}
else
{
    console.log("cannot vote")
}
console.log(c) 
*/
//const employees = 
//[
//    {name:"ananya",age:21},
 //   {name:"akshaya",age:21}
//]

//forEach

//const display =(val) =>
//{
   // console.log(val.name)
//} 
//employees.forEach(display) 

/*let numbers = [10,20,30,40,50]
numbers.forEach(add)
function add(val)
{
    console.log(val+5)
} 

//Arrow function
//const add = (a,b)=> a+b

const SumofEven = (n) =>
{
    let sum =0
   for(let i=0;i<=n;i++)
   {
      if(i%2==0){
      sum += i;
      }
   }
   //console.log(sum)
   return sum
}
let n = 50
const ar =  SumofEven(n)
console.log(ar) */ 

const o=document.querySelector("#output")
o.textContent = "Hello rit"

function displayDate()
{
    document.getElementById("demo").innerHTML = Date()
}
