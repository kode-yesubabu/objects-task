let student = {
    name: "Nani",
    age: 21,
    course: "JavaScript",
    address: {
        city: "Visakhapatnam",
        state: "Andhra Pradesh",
        pincode: 530001
    }
};

console.log(student);



// 2. Safely access missing property using Optional Chaining (?.)


console.log(student.address?.city);        // Exists
console.log(student.address?.country);     // Undefined
console.log(student.contact?.phone);       // Undefined


3)

console.log("Student Details:");

for (let key in student) {
    console.log(key, ":", student[key]);
}



// 4. Copy an object and change a property,
//    also add a new property


let studentCopy = {
    ...student
};

studentCopy.name = "Rahul";
studentCopy.email = "rahul@gmail.com";

console.log("Original Object:");
console.log(student);

console.log("Copied Object:");
console.log(studentCopy);



// 5. Decide whether to use Array or Object


// List of Marks -> Array
let marks = [80, 90, 95, 88];

// User Profile -> Object
let userProfile = {
    name: "Nani",
    age: 21,
    city: "Vizag"
};

// Shopping Cart Items -> Array of Objects
let shoppingCart = [
    {
        item: "Laptop",
        price: 50000
    },
    {
        item: "Mouse",
        price: 700
    }
];

console.log(marks);
console.log(userProfile);
console.log(shoppingCart);



// 6. Create a company object with nested
//    department

let company = {
    name: "ABC Technologies",

    departments: {
        hr: {
            id: 101,
            name: "Human Resources",
            description: "Handles employees"
        },

        developer: {
            id: 102,
            name: "Development",
            description: "Develops software"
        },

        testing: {
            id: 103,
            name: "Testing",
            description: "Tests applications"
        }
    }
};

console.log("Company Departments:");

for (let dept in company.departments) {

    console.log("Department:", dept);

    console.log("ID:",
        company.departments[dept].id);

    console.log("Name:",
        company.departments[dept].name);

    console.log("Description:",
        company.departments[dept].description);

    console.log("----------------------");
}

// Optional Chaining
console.log(company.departments.finance?.name);



// 7. Create a book object


let book = {
    title: "JavaScript Basics",
    author: "John",
    rating: 4.2,

    describe: function () {
        console.log("Book by an author named as " + this.author);
    }
};

// Update Rating
book.rating = 4.8;

console.log(book);

book.describe();



// 8. Create objects for
//    Movie
//    Product
//    User Profile

// Movie Object
let movie = {
    title: "Pushpa",
    hero: "Allu Arjun",
    rating: 4.9
};

console.log(movie);


// Product Object
let product = {
    name: "Mobile",
    brand: "Samsung",
    price: 25000
};

console.log(product);


// User Profile Object
let user = {
    name: "Nani",
    age: 21,
    email: "nani@gmail.com"
};

console.log(user);



// 9. Try using 'this' method


let employee = {

    name: "Ravi",

    salary: 40000,

    company: "Infosys",

    showDetails: function () {
        console.log("Employee Name:", this.name);
        console.log("Salary:", this.salary);
        console.log("Company:", this.company);
    }

};

employee.showDetails();



Example 4: The real problem

Suppose you write:

console.log(student.contact.phone);

But your object is:

let student = {
    name: "Nani",
    age: 21
};

There is no contact object.

JavaScript first tries:

student.contact

which is

undefined

Then it tries

undefined.phone

That is impossible.

So JavaScript throws an error.

Output

TypeError:
Cannot read properties of undefined (reading 'phone')
Solution: Optional Chaining (?.)

Instead write:

console.log(student.contact?.phone);

JavaScript checks:

Does contact exist?
If yes → access phone.
If no → stop and return undefined.

Output

undefined

No error occurs.

Another Example
let employee = {
    name: "Ravi"
};

console.log(employee.address?.city);

Here

employee
│
└── name

There is no address.

Without ?.

console.log(employee.address.city);

❌ Error

With ?.

console.log(employee.address?.city);

✅ Output

undefined
One More Example
let mobile = {
    brand: "Samsung",
    specification: {
        ram: "8GB",
        storage: "128GB"
    }
};

console.log(mobile.specification?.ram);

Output

8GB

Now check a missing property.

console.log(mobile.specification?.battery);

Output

undefined

No error because specification tely understood how this works with object methods.

X
Y

✅ Excellent! Your answer is 100% correct.

Output:

X
Y

This means you've understood the core concept of this.

Now let me tell you one more important thing that every JavaScript beginner should know.

Why does this work here?
let x = {
    name: "X"
};

let y = {
    name: "Y"
};

function show() {
    console.log(this.name);
}

x.show = show;
y.show = show;

Notice that we created only one function:

function show() {
    console.log(this.name);
ggest hurdles for JavaScript beginners, and you've worked through the key idea. The next topics that build on this are arrow functions and this, and call(), apply(), and bind(), which give you even more control over what this refers to.