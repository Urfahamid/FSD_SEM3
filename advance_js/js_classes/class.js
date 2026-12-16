//private variable can access by constructor
//with this keyword
class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    display() {
        console.log("name", this.name);
        console.log("marks", this.marks);
    }
}

const student = new Student("vikas", 45);
student.display();
//bind.js
//s
