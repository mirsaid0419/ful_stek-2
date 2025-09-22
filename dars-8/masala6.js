let map2 = new Map([
  ["a", "3"],
  ["c", 39],
  ["d", "67"],
  ["t", 50],
  ["e", 36],
]);
map2.forEach((value, key) => {
  if (typeof value === "number") {
    map2.set(key, value * 2);
  }
});
console.log(map2);
