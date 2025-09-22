function calculate(a, b) {
  console.log(`${this.operation} natijasi: ${a + b}`);
}

const math = { operation: "Qo‘shish" };
calculate.apply(math,[2,5])