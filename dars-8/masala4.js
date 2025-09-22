let map = new Map([
  ["a", 1],
  ["c", 3],
  ["b", 2],
]);
map=[...map.entries()].sort((a,b)=>a[0].localeCompare(b[0]));
console.log(map);
