function Person(){
    this.name="John";
    this.age=30;
}
const person=new Person();
Person.prototype.gender="Male";
console.log(Person.prototype)