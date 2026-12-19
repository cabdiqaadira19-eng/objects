         // 1
// let student ={
//     name:"Ali",
//     age:21,
//     major:"English",
//     grade:"A",
// }
// console.log(student);


     //   2
// let car={
//     brand:"Toyota",
//     model:"corolla",
//     color:"blue",
//     year:2013
// }
// console.log(car.brand);
// console.log(car.model);



//          3
// let book={
//     title:"The Great Gatsby",
//     auther:"F. Scott Fitzgerald",
//     pages:"180",
//     genre:"Fiction"
// }
// console.log(book["title"])
// console.log(book["auther"])


//          4
// let student={
//     name:"Ali",
//     age:20,
//     major:"Computer Science",
//     grade:"B"
// }
// student.age=21
// student.grade="A"
// console.log(student);


//         5
// let customer={
//     name:"Hodan",
//     phone:"0612345678",
//     city:"moqadishu"
// }
// customer["city"]="Hargeisa"
// console.log(customer);


//       6
// let student={
//     name:"Amina",
//     major:"Data Science"
// }
// student.nationality="somali"
// student["phoneNumber"]="0615555555"
// console.log(student);


//          7

// let student={
//     name:"Ahmed",
//     age:22,
//     major:"Engilsh",
//     greet: function(){
//         console.log("Hello,my name is" + this.name);
//     }
// };
// student.greet();

//            8
// let bankAccount={
//     holderName:"mohamed",
//     blance:25000,
//     showBalance: function(){
//         console.log("Holder Name:" + this.holderName);
//         console.log("Balance:" + this.blance);
//     }
// };
// bankAccount.showBalance();


//           9
// let product={
//     name:"Laptop",
//     price:750,
//     quantity:10,
//     calculateTotal:function(){
//         return this.price * this.quantity;
//     }
// };
// console.log(product.calculateTotal());


//         10
// let emplooyee={
//     name:"fatima",
//     position:"Developer",
//     department:"IT",
//     salary:2500
// }
// for(let key in emplooyee){
//     console.log(key + ":"+ emplooyee[key])
// }

//          11
// let student={
//     name:"Hassan",
//     age:21,
//     major:"Computetr Science",
//     grade:"A"
// }
// console.log(Object.keys(student));

//          12
// let student={
//     name:"maryan",
//     age:20,
//     major:"Data Science",
//     grade:"B"
// }
// console.log(Object.values(student));
       
//         13
// let product = {
//     name: "Phone",
//     price: 350,
//     category: "Electronics",
//     stock: 20
// }
// console.log(Object.entries(product));

//             14
// let student = {
//     name: "Ahmed",
//     age: 21,
//     major: "Computer Science",
//     courses: ["JavaScript", "Python", "SQL"]
// }
// console.log(student.name);
// console.log(student.courses);

//            15
// let employee = {
//     name: "Hodan",
//     position: "Data Analyst",
//     skills: ["Python", "SQL", "Excel", "Power BI"]
// }
// console.log(employee.name);
// console.log(employee.skills);

//           16
// let restaurant = {
//     name: "Hodan Restaurant",
//     location: "Mogadishu",
//     menu: ["Rice", "Pasta", "Chicken", "Fish"]
// }
// console.log(restaurant.name);
// console.log(restaurant.menu[0]);
// console.log(restaurant.menu[3]);

//           17
// let student = {
//     name: "Amina",
//     courses: ["Statistics", "Python", "Machine Learning", "Database"]
// };
// student.courses.push("NLP")
// student.courses[3] = "SQL"
// console.log(student);


//            18
// let student = {
//     name: "Abdullahi",
//     address: {
//         city: "Mogadishu",
//         district: "Hodan",
//         street: "Makaar"
//     }
// };
// console.log(student.name);
// console.log(student.address.city);

//             19
// let customer = {
//     name: "Khadra",
//     account: {
//         accountNumber: "ACC5001",
//         accountType: "Savings",
//         balance: 3200
//     }
// };
// console.log(customer.name);
// console.log(customer.account.balance);

//            20
// let employee = {
//     name: "Hassan",
//     position: "IT Manager",
//     contact: {
//         phone: "061122334",
//         email: "hassan@company.com"
//     }
// };
// employee.contact.phone = "0615555555";
// console.log(employee.contact);

//             21
// let student = {
//     name: "Mohamed",
//     studentId: "S001",
//     courses: ["JavaScript", "Database", "Networking"],
//     address: {
//         city: "Mogadishu",
//         district: "Wadajir"
//     }
// };
// console.log(student.name);
// console.log(student.courses[1]);
// console.log(student.address.city);


        //  22
// let product={
//     name:"Laptop",
//     price:"900",
//     features:["8GB ram","256GB SDD","Core i5"],
//     supplier:{name:"SomTech",country:"somali"}
// }
//  console.log(product.name)
//  console.log(product.features)
//  console.log(product.supplier.name)

//             23
// function Student(name, age, major) {
//     this.name = name;
//     this.age = age;
//     this.major = major;
// }
// let student1 = new Student("Ali", 20, "Computer Science")
// let student2 = new Student("Amina", 22, "Data Science")
// console.log(student1);
// console.log(student2);

//               24
// class Car {
//     constructor(brand, year) {
//         this.brand = brand;
//         this.year = year;
//     }
//     showInfo() {
//         console.log(this.brand + " " + this.year);
//     }
// }
// let car1 = new Car("Toyota", 2022)
// let car2 = new Car("BMW", 2024)
// car1.showInfo();
// car2.showInfo();

//             25
// let jsonString = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';
// let student = JSON.parse(jsonString);
// student.university = "Jamhuriya University";
// console.log(student.name);
// console.log(student.courses);
// let newJson = JSON.stringify(student);
// console.log(newJson);

