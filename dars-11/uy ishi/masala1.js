function Car(brand, model, year) {
  (this.brand = brand), (this.model = model), (this.year = year);
}
Car.prototype.getInfo = function () {
  return `Brand:${this.brand}, Model:${this.model}, Year:${this.year}`;
};
let car1 = new Car("Toyota", "Camry", 2025);
console.log(car1.getInfo());