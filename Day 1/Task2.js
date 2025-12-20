 //Create a let variable inside a block {} and try to access it outside. Then do the same with a const variable. Observe the errors.
 //Using let
 {
  let x = 10;
  console.log(x); 
}
console.log(x);

//Using const
{
  const y = 20;
  console.log(y); 
}
console.log(y); 