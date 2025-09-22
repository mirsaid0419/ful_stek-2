// let a = setInterval(() => {
//   console.log("salom");
// }, 1000);
// setTimeout(() => {
//   clearInterval(a);
// }, 5000);

let a = {
  name: "sattor",
  age: 23,
  position: "latta",
  get getName() {
    return this.name;
  },
};
Object.defineProperty(a, "age", {
  value: 43,
  configurable: false,
});
delete a.age
// a.age=78
// Object.defineProperty(a, "age", {
//   value: 78,
// });
console.log(Object.getOwnPropertyDescriptor(a, "age"));
// console.log(descp);
