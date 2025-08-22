// 
//synchronous metghod
////!--console.log("fist")
//console.log("second")
//console.log("third")-->


//asynchronous method
//promise
//3 state( pending,fullfilled,rejected)

//console.log("fist")
///setTimeout(()=>console.log("second"),2000)
//console.log("third")
//const myPromise=new Promise(( resolve,
   // reject )=> {


//fullfilled
//console.log(myPromise)
//myPromise.then(value=>{ 
  //  return value +" welcome"
//})
 //.then (newValue=>console.log(newValue)).

 //rejected
// catch(err=> 
  //  {
  //  console.log(err)
 //})

 //myNextPrmosie.then(value1=>{ 
   // console.log(value1)
//})

//myPromise.then(value=>{ 
  //   console.log(value)
//})
 
//const user=fetch("https://jsonplaceholder.typicode.com/users"
//).then(Response=>{
  //  return Response.json()
//})
//.then(users=>{
 //   console.log(users)
//})
//.then(users1=>{
  //  users1. forEach(users1=>{
    //    console.log(users1)
    //})
//})
 //console.log(user)

//async/ await const myUser={
    //userlist:[]
//}
//const user = async()=>{
  // const Response = await fetch("https://jsonplaceholder.typicode.com/users")
   //const users= await Response.json()
   
   //return users
//}


//const anotherFunction =async()=>{
  //  const data=  await user()
    //myUser.userlist=data
    //console.log(myUser)
    //return data 
    
//}
//anotherFunction()

//const dad=async()=>{
  //  const responses=await fetch ("https://icanhazdadjoke.com/",{
    //  method:"GET" ,
      //headers:{
        //Accept:"text/plain"
      //} 
    //})
    //const jokeData=await responses.text()
    //console.log(jokeData)   
//}
//dad()

//const dad1=async()=>{
  //  const responses1=await fetch ("https://icanhazdadjoke.com/",{
    //  method:"GET" ,
      //headers:{
        //Accept:"application/json"
      //} 
    //})
    //const jokeData1=await responses1.json()
    //console.log(jokeData1.joke)   
//}
//dad1()




//const myUse1={
   // userlist:[]
//}


//const user1 = async()=>{
  //  const Response = await fetch("https://jsonplaceholder.typicode.com/users")
    //const users= await Response.json()
    //anotherFunction1(users)
    //return users
 //}
 //const anotherFunction1 =(data)=>{
   // myUse1.userlist=data
    //console.log(myUse1)
    //return data 
 //}
//user1()
//console.log(myUse1)

const jokeobject={ id:"a50zsH6pWnb",
joke:"what do you call a fly without wings? A walk."}
  

const dad1=async(jokeobj)=>{
      const responses1=await fetch ("https://httpbin.org/post" ,{
        method:"POST" ,
        headers:{
        "content-Type":"application/json"
        } ,
        body:JSON.stringify(jokeobj)
      })
      const responsesData=await responses1.json()
      console.log(responsesData.headers)   
  }
  dad1(jokeobject)


  