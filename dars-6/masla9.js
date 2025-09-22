const mathOperations = {
  add(a, b) {
    console.log(`${this.operation} natijasi: ${a + b}`);
  },
};

const calculator = { operation: "Qo‘shish" };

let hisob= mathOperations.add.bind(calculator)
hisob(23,23)