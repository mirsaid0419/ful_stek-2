let user={name:"mirsaid"}
function greet() {
  console.log(`Salom, mening ismim ${this.name}`);
}
greet.call(user)