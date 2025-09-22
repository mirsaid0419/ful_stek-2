let map1 = new Map([
  ["a", 1],
  ["c", 3],
  ["b", 2],
]);
let map2 = new Map([
  ["a", 4],
  ["c", 39],
  ["d", 20],
  ["t", 50],
]);

for (let i of [...map2]) {
  map1.set(i[0], i[1]);
}
console.log(map1);
