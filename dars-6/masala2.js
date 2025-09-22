let person={name:"Shahzod"}
function introduce(age,job) {
    console.log(`Mening ismim ${this.name}\nyoshim ${age} da\nkasbim ${job}`);
}
introduce.call(person,23,"dasturchi")