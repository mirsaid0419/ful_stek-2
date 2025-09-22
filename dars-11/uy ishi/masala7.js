class Telefon {
  constructor(brand, model, price) {
    this.brand = brand;
    this.model = model;
    this.price = price;
  }
}
Telefon.prototype.call=function(){
    console.log(`Calling from ${this.brand} ${this.model} price:${this.price}`);
}
let phone1 = new Telefon("iPhone","13","1200$");
phone1.call()