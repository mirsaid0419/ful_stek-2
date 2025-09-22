function displayInfo(age, city) {
  console.log(`Ism: ${this.name}, Yosh: ${age}, Shahar: ${city}`);
}

const user = { name: "Dilshod" };
displayInfo.apply(user,[23,"Tashkent"])