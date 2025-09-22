let map2 = new Map([
  ["a", "3"],
  ["c", 39],
  ["d", "67"],
  ["t", 50],
  ["e", 36],
]);
let b=new Map()
map2.forEach((value,key)=>{if(value%2==0){b.set(key,value)}})
console.log(b);
