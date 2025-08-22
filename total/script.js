
  
//     a = [1, 2, 3, 4, 5];
//     b = [5, 6, 1, 2, 3];
//    c = list(set(a) - set(b))
//    console.log(c)


//    let a = [1, 2, 3, 4, 5];
//    let result = a.map(x => x % 2 === 0 ? x * 2 : x *5);
//    console.log(result);

//    let ab=[1,2,3,4,5,6]
//    let resulta = ab. map(
//     x => x % 2 
//    )
//    if(resulta == 0){
//     return  x*2;
//    }
//    else{
//     return x *5;
//    }

   ar=["k","w","s"];
   names=["Kumar","abram","wasin"];
   for(i=0; i<ar.length; i++){
   let value=   names.map(item=>item === ar[i] ? Object.entries([ar],item):""); 
  console.log(value);

}
 
   