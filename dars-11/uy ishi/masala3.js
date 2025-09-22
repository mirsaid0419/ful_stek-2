let numbers = [1, 2, 3, 4, 5];
Array.prototype.sum=function(){
    return this.reduce((sum, num) => (sum += num),0);
}
console.log(numbers.sum());
