import mysql from "mysql2/promise";

const db= await mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Raju@123",
    database:"msms",
});

console.log("mysql connected successfully!");
console.log(await db.execute("select * from customer"));
console.log(process);
