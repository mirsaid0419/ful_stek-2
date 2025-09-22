let car={
    brand:"chevrolet",
    spead:100
}
car.drive=function(){
    console.log(this.brand + " isdriving at " + this.spead + " km/h")
}
let sportsCar=Object.create(car,{spead:{value:200}})
// sportsCar.spead=200
sportsCar.drive()