function Person(name){
    this.name=name
}
Person.prototype.greet=function(){
    console.log(`Hello, my name is ${this.name}`);
}
function Employee(){}
Employee.prototype=Object.create(Person.prototype)
Employee.prototype.constructor=Employee
let b=new Employee()
let a=new Person("toshmat")
a.greet()
