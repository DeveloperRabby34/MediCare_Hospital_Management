
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const { randomUUID } = require("crypto");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const DB_FILE = path.join(__dirname, "database.json");

const allowedTypes = [
  "doctor",
  "patient",
  "appointment",
  "prescription",
  "medicine",
  "department"
];

// Database file তৈরি করা
function initializeDatabase() {
  if (!fs.existsSync(DB_FILE)) {
    const initialData = {};

    allowedTypes.forEach(type => {
      initialData[type] = [];
    });

    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2));
  }
}

// Database থেকে তথ্য পড়া
function readDatabase() {
  initializeDatabase();
  return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
}

// Database-এ তথ্য Save করা
function writeDatabase(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

app.get("/", (req, res) => {
  res.json({
    message: "MediCare API is running",
    database: "JSON File Database"
  });
});

// সব তথ্য দেখা
app.get("/api/:type", (req, res) => {
  try {
    const { type } = req.params;

    if (!allowedTypes.includes(type)) {
      return res.status(400).json({ error: "Invalid data type" });
    }

    const database = readDatabase();
    res.json(database[type]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// নতুন তথ্য যোগ করা
app.post("/api/:type", (req, res) => {
  try {
    const { type } = req.params;

    if (!allowedTypes.includes(type)) {
      return res.status(400).json({ error: "Invalid data type" });
    }

    const database = readDatabase();

    const newRecord = {
      _id: randomUUID(),
      ...req.body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    database[type].push(newRecord);
    writeDatabase(database);

    res.status(201).json(newRecord);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// তথ্য Update করা
app.put("/api/records/:id", (req, res) => {
  try {
    const database = readDatabase();
    const { id } = req.params;

    for (const type of allowedTypes) {
      const index = database[type].findIndex(
        record => record._id === id
      );

      if (index !== -1) {
        database[type][index] = {
          ...database[type][index],
          ...req.body,
          _id: id,
          updatedAt: new Date().toISOString()
        };

        writeDatabase(database);
        return res.json(database[type][index]);
      }
    }

    res.status(404).json({ error: "Record not found" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// তথ্য Delete করা
app.delete("/api/records/:id", (req, res) => {
  try {
    const database = readDatabase();
    const { id } = req.params;

    for (const type of allowedTypes) {
      const index = database[type].findIndex(
        record => record._id === id
      );

      if (index !== -1) {
        database[type].splice(index, 1);
        writeDatabase(database);

        return res.json({ message: "Record deleted successfully" });
      }
    }

    res.status(404).json({ error: "Record not found" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`MediCare API listening on port ${PORT}`);
  console.log("Database: JSON File Database");
});
