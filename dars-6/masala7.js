function sayHello() {
  console.log(`Salom, men ${this.name}!`);
}

const user = { name: "Bekzod" };

let hello=sayHello.bind(user)
hello()