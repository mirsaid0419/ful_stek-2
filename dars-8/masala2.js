let a = [
  { id: 1, name: "Ali" },
  { id: 2, name: "Vali" },
];
let b=new Map()
a.forEach((value)=>{b.set(value.id,value.name)
})
console.log(b);

