class Book{
    constructor(title,author,year){
        this.title=title;
        this.author=author;
        this.year=year
    }
}
Book.prototype.getSummary=function(){
    console.log(`title:${this.title}, author:${this.author}, year${this.year}`);
}
let book1 = new Book("The Alchemist", "Paulo Coelho",1988);
book1.getSummary()