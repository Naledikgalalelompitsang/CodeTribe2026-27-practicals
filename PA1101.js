var libraryname = "galeshewe library"

class book {
    constructor (title,author){
        this.title=title;
        this.author=author;
    }
    display(){
        let book =this.title+ " by " + this.author
        console.log(book);
    }
}
let book1 = new book("math for kids","Naledi");
book1.display()