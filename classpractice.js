// class Car{
//     constructor(brand, model, year){
//         this.brand = brand;
//         this.model = model;
//         this.year = year;
//     }
//     getInfo(){
//         console.log(this.brand, this.model, this.year);
//     }
// }
// let car1 = new Car("Tesla", "Model3", 2022);
// car1.getInfo();


// class Student{
//     constructor(name, age, grade){
//         this.name = name;
//         this.age = age;
//         this.grade = grade;
//     }
//         introduce(){
//             console.log(`Hi Iam ${this.name} and Iam in grade ${this.grade}`);
//         }
    
// }
// let intr = new Student("Ramesh", 18, 12);
// intr.introduce();


// class Product{
//     constructor(name, price){
//         this.name = name;
//         this.price = price;
//     }
// }
// class Cart{
//     constructor(){
//     this.items = [];
// }

//     addItem(product){
//         this.items.push(product);
//         console.log(`${product.name}) added to cart`);
//     }
//     total(){
//         let sum = 0;
//         this.items.forEach(item => sum += item.price);
//         return sum;
//     }
//     checkout(){
//         let totalPrice = this.total();
//         console.log(`Total price: ${totalPrice}`);
    
//     this.items = [];
//     console.log("complete.")
//     }
// }


