let a = new Map([
  ["2023-06-01", 100],
  ["2021-01-01", 80],
  ["2022-05-23", 30]
]);
a =[...a];
a.sort((c,b)=>c[0].localeCompare(b[0]))
a=new Map(a)
console.log(a);