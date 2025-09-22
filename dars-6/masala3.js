const teacher = {
  name: "Asad",
  subject: "Matematika",
  introduce() {
    console.log(`Men ${this.name}, ${this.subject} o‘qituvchisiman.`);
  },
};
const anotherTeacher = { name: "Karim", subject: "Fizika" };
teacher.introduce.call(anotherTeacher)