let map = new Map([
  ["a", 1],
  ["b", 2],
  ["c", 3],
]);
let qiymat = 2;
map.forEach((value, key) => {
  if (value === qiymat) {
    console.log(key);
  }
});
