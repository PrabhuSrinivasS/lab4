
const { MongoClient, ObjectId } = require('mongodb');
 
// Connection URL
const url = 'mongodb://localhost:27017';
 
// Database Name
const dbName = 'College';
 
// Create a new MongoClient
const client = new MongoClient(url);
 
// Connect to the MongoDB server
async function connectDB() {
    try {
        await client.connect();
        console.log('Connected to the database');
    } catch (error) {
        console.error('Error connecting to the database:', error);
    }
}
 
// Insert operation (Create)
async function insertStudent(student) {
    const db = client.db(dbName);
 
    try {
        const result = await db.collection('student').insertOne(student);
 
        console.log(`Student with id ${result.insertedId} inserted successfully`);
 
    } catch (err) {
        console.error('Error inserting student:', err);
    }
}
 
// Update operation
async function updateStudent() {
    const db = client.db(dbName);
 
    try {
 
        // Give ObjectId here
        const result = await db.collection('student').updateOne(
            { _id: new ObjectId('69feb43b2541fb5daaabc117') },
            { $set: { Dept: "CSE" } }
        );
 
        console.log('Student data updated successfully');
 
    } catch (err) {
        console.error('Error updating student:', err);
    }
}
 
// Find all students
async function findAllStudents() {
    const db = client.db(dbName);
 
    try {
 
        const students = await db.collection('student').find({}).toArray();
 
        console.log('All students:', students);
 
    } catch (err) {
        console.error('Error finding students:', err);
    }
}
 
// Delete operation
async function deleteStudent(Id) {
    const db = client.db(dbName);
 
    try {
 
        const result = await db.collection('student').deleteOne(
            { _id: new ObjectId(Id) }
        );
 
        console.log(`Student with id ${Id} deleted successfully`);
 
    } catch (err) {
        console.error('Error deleting student:', err);
    }
}
 
// Perform operations
connectDB()
.then(async () => {
 
    // Insert a student
    const exampleStudent = {
        name: 'Monisha',
        age: 18,
        cgpa: 6.38,
        Dept: "CSE"
    };
 
    await insertStudent(exampleStudent);
 
    // Find all students
    await findAllStudents();
 
    // Update a student
    await updateStudent();
 
    // Delete a student
    // Give ObjectId here
    const studentIdToDelete = '6a009d3c68fd89136bfe0796';
 
    await deleteStudent(studentIdToDelete);
 
    // Close the connection
    client.close();
 
});

// //DB QUERIES 

// Open VS Code terminal and type:a
// Bash
// mongosh
// If connected successfully, you will see MongoDB shell.
// Step 2 — Create Database
// JavaScript
// use collegeDB
// MongoDB creates the database automatically when data is inserted.
// To verify:
// JavaScript
// show dbs
// Step 3 — Create Collection
// JavaScript
// db.createCollection("students")
// To check collections:
// JavaScript
// show collections
// Step 4 — Insert One Document
// JavaScript
// db.students.insertOne({
// name:"Manasa",
// age:20,
// city:"Bengaluru",
// cgpa:8.5,
// fulltime:true
// })
// Expected output:
// JSON
// {
//  acknowledged: true,
//  insertedId: ObjectId(...)
// }
// Step 5 — Insert Multiple Documents
// JavaScript
// db.students.insertMany([
// {
// name:"Anu",
// age:18,
// city:"Mysuru",
// cgpa:9.1,
// fulltime:true
// },
// {
// name:"Rahul",
// age:22,
// city:"Bengaluru",
// cgpa:7.8,
// fulltime:false
// },
// {
// name:"Sanvi",
// age:25,
// city:"Delhi",
// cgpa:8.9,
// fulltime:true
// },
// {
// name:"Kiran",
// age:30,
// city:"Mumbai",
// cgpa:6.5,
// fulltime:false
// }
// ])
// Step 6 — Display All Documents
// JavaScript
// db.students.find()
// Better formatted output:
// JavaScript
// db.students.find().pretty()
// Step 7 — Find One Document
// JavaScript
// db.students.findOne({name:"Anu"})
// Step 8 — Projection Examples
// Show only names:
// JavaScript
// db.students.find({}, {name:1,_id:0})
// Show name and age:
// JavaScript
// db.students.find({}, {name:1,age:1,_id:0})
// Exclude cgpa:
// JavaScript
// db.students.find({}, {cgpa:0})
// Step 9 — Comparison Operators
// Less than
// JavaScript
// db.students.find({age:{$lt:20}})
// Less than or equal
// JavaScript
// db.students.find({age:{$lte:20}})
// Greater than
// JavaScript
// db.students.find({age:{$gt:20}})
// Greater than or equal
// JavaScript
// db.students.find({age:{$gte:20}})
// Equal to
// JavaScript
// db.students.find({cgpa:{$eq:8.5}})
// Not equal
// JavaScript
// db.students.find({name:{$ne:"Anu"}})
// Between two values
// JavaScript
// db.students.find({
// age:{
// $gte:18,
// $lte:25
// }
// })
// Step 10 — Logical Operators
// AND
// JavaScript
// db.students.find({
// $and:[
// {fulltime:true},
// {age:{$lte:25}}
// ]
// })
// OR
// JavaScript
// db.students.find({
// $or:[
// {city:"Delhi"},
// {cgpa:{$gte:9}}
// ]
// })
// NOT
// JavaScript
// db.students.find({
// age:{
// $not:{
// $gte:25
// }
// }
// })
// NOR
// JavaScript
// db.students.find({
// $nor:[
// {city:"Delhi"},
// {fulltime:false}
// ]
// })
// Step 11 — Update One Document
// JavaScript
// db.students.updateOne(
// {name:"Rahul"},
// {$set:{cgpa:8.2}}
// )
// Check update:
// JavaScript
// db.students.find({name:"Rahul"})
// Step 12 — Update Multiple Documents
// Add new field:
// JavaScript
// db.students.updateMany(
// {},
// {$set:{course:"Python"}}
// )
// Verify:
// JavaScript
// db.students.find()
// Step 13 — Remove a Field
// JavaScript
// db.students.updateMany(
// {},
// {$unset:{course:""}}
// )
// Step 14 — Add Field if Missing
// JavaScript
// db.students.updateMany(
// {feesPaid:{$exists:false}},
// {$set:{feesPaid:true}}
// )
// Step 15 — Delete One Document
// JavaScript
// db.students.deleteOne({name:"Sanvi"})
// Check:
// JavaScript
// db.students.find()
// Step 16 — Delete Multiple Documents
// JavaScript
// db.students.deleteMany({fulltime:false})
// Step 17 — Count Documents
// JavaScript
// db.students.countDocuments()
// Step 18 — Sort Documents
// Ascending:
// JavaScript
// db.students.find().sort({age:1})
// Descending:
// JavaScript
// db.students.find().sort({cgpa:-1})
// Step 19 — Limit Records
// JavaScript
// db.students.find().limit(2)
// Step 20 — Delete Database
// JavaScript
// db.dropDatabase()
// Important Notes
// Always Use Proper Quotes
// Correct:
// JavaScript
// "name":"Anu"
// Wrong:
// JavaScript
// ”Anu”


 
