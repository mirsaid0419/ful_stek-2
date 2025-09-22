let map2 = new Map([
  ["a", "3"],
  ["c", 39],
  ["d", "67"],
  ["t", 50],
  ["e", 36],
]);
let b=new Map()
map2.forEach((value,key)=>{
    b.set(value,key)
})
console.log(b);
