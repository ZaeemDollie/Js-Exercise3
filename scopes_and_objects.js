let globalCount = 0;

function count() {
    let localCount = 0;
    globalCount++;
    localCount++;

    console.log(`Global Count: ${globalCount}, Local Count: ${localCount}`);
    
}
    count();
    count();
    count();

function modifyCounts() {
    globalCount++;

    let localCount = 0;
    localCount++;

    console.log(`Global Count: ${globalCount}, Local Count: ${localCount}`);
}

    modifyCounts();

function resetGlobalCount() {
    globalCount = 0;
    console.log(`Global Count reset to: ${globalCount}`);
}

function Student (name, age) {
    this.name = name;
    this.age = age;

    this.greet = function() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}

let student1 = new Student("Zaeem", 24);
student1.greet();
let student2 = new Student("Yaqeen", 20);
student2.greet();
let student3 = new Student("Muammar", 24);
student3.greet();

let student = {
  firstName: "John",
  lastName: "Doe",
  age: 20,

  school: {
    name: "ABC University",
    location: "New York",
    postalCode: 10001
},

hobbies: {
  firstHobby: "Reading",
  secondHobby: "Swimming",
}

}

console.log(student);