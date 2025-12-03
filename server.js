const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "RegisterPage"
});

// CREATE
app.post("/create", (req, res) => {
    const { name, email, password } = req.body;

    const sql = "INSERT INTO students (name, email, password) VALUES (?, ?, ?)";
    db.query(sql, [name, email, password], (err) => {
        if (err) return res.json({ message: "Error in DB" });
        res.json({ message: "User created successfully" });
    });
});

// READ all users
app.get("/users", (req, res) => {
    db.query("SELECT * FROM students", (err, result) => {
        if (err) return res.json({ message: "Error fetching data" });
        res.json(result);
    });
});

// UPDATE user
app.put("/update/:id", (req, res) => {
    const { id } = req.params;
    const { name, email, password } = req.body;

    const sql = "UPDATE students SET name=?, email=?, password=? WHERE id=?";
    db.query(sql, [name, email, password, id], (err) => {
        if (err) return res.json({ message: "Update failed" });
        res.json({ message: "User updated successfully" });
    });
});

// DELETE user
app.delete("/delete/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM students WHERE id=?";
    db.query(sql, [id], (err) => {
        if (err) return res.json({ message: "Delete failed" });
        res.json({ message: "User deleted successfully" });
    });
});

app.listen(5000, () => console.log("Server running on port 5000"));
