require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: process.env.DB_PASSWORD,
    database: "notebook_db"
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.log("Database connection failed");
        console.log(err);
    } else {
        console.log("Connected to MySQL");
    }
});

// Test route
app.get("/", (req, res) => {
    res.send("Backend is working");
});

// CREATE
app.post("/notes", (req, res) => {

    const { title, content } = req.body;

    const sql = "INSERT INTO notes (title, content) VALUES (?, ?)";

    db.query(sql, [title, content], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Failed to save note"
            });
        }

        res.json({
            message: "Note saved successfully",
            id: result.insertId
        });
    });
});

// READ
app.get("/notes", (req, res) => {

    const sql = "SELECT * FROM notes ORDER BY id DESC";

    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Failed to fetch notes"
            });
        }

        res.json(result);
    });
});

// UPDATE
app.put("/notes/:id", (req, res) => {

    const { id } = req.params;
    const { title, content } = req.body;

    const sql =
        "UPDATE notes SET title = ?, content = ? WHERE id = ?";

    db.query(sql, [title, content, id], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Failed to update note"
            });
        }

        res.json({
            message: "Note updated successfully"
        });
    });
});

// DELETE
app.delete("/notes/:id", (req, res) => {

    const { id } = req.params;

    const sql = "DELETE FROM notes WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Failed to delete note"
            });
        }

        res.json({
            message: "Note deleted successfully"
        });
    });
});

// Start Server
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});