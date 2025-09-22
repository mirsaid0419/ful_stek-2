function introduce(age, job) {
  console.log(`Men ${this.name}, yoshim ${age}, kasbim ${job}.`);
}

const person = { name: "Shahzod" };

let gap = introduce.bind(person);
gap(23, "usta");
