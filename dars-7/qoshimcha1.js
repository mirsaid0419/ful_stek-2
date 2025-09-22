let a = [true, false, false, true, false];
b=0
a.forEach(element => {
  if(element){
    b+=1
  }  
});
console.log(b);
