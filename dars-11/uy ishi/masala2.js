let animal = {
  makeSound() {
    console.log("Some sound");
  },
};
let dog = {
  __proto__: animal,
  bark() {
    console.log("woof");
  },
};
dog.makeSound()
dog.bark()