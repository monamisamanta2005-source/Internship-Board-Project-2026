
const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();

app.use(cors());
app.use(express.json());

// 1. GET all internships with pagination
app.get("/api/internships", (req, res) => {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10));
    const offset = (page - 1) * limit;

    const internships = db.prepare(
        "SELECT * FROM internships LIMIT ? OFFSET ?"
    ).all(limit, offset);

    const total = db.prepare(
        "SELECT COUNT(*) AS count FROM internships"
    ).get().count;

    res.json({
        success: true,
        page,
        limit,
        total,
        data: internships
    });
});

// 2. GET internship by ID
app.get("/api/internships/:id", (req, res) => {
    const internship = db.prepare(
        "SELECT * FROM internships WHERE id = ?"
    ).get(req.params.id);

    if (!internship) {
        return res.status(404).json({
            success: false,
            error: "Internship not found"
        });
    }

    res.json({ success: true, data: internship });
});

// 3. POST create internship
app.post("/api/internships", (req, res) => {
    const { title, company, location, description } = req.body;

    if (typeof title !== "string" || !title.trim() ||
        typeof company !== "string" || !company.trim()) {
        return res.status(400).json({
            success: false,
            error: "Title and company are required"
        });
    }

    const result = db.prepare(`
        INSERT INTO internships (title, company, location, description)
        VALUES (?, ?, ?, ?)
    `).run(title.trim(), company.trim(), location || null, description || null);

    const internship = db.prepare(
        "SELECT * FROM internships WHERE id = ?"
    ).get(result.lastInsertRowid);

    res.status(201).json({ success: true, data: internship });
});

// 4. PUT update internship
app.put("/api/internships/:id", (req, res) => {
    const existing = db.prepare(
        "SELECT * FROM internships WHERE id = ?"
    ).get(req.params.id);

    if (!existing) {
        return res.status(404).json({
            success: false,
            error: "Internship not found"
        });
    }

    const { title, company, location, description } = req.body;

    if (typeof title !== "string" || !title.trim() ||
        typeof company !== "string" || !company.trim()) {
        return res.status(400).json({
            success: false,
            error: "Title and company are required"
        });
    }

    db.prepare(`
        UPDATE internships
        SET title = ?, company = ?, location = ?, description = ?
        WHERE id = ?
    `).run(title.trim(), company.trim(), location || null,
        description || null, req.params.id);

    const updated = db.prepare(
        "SELECT * FROM internships WHERE id = ?"
    ).get(req.params.id);

    res.json({ success: true, data: updated });
});

// 5. DELETE internship
app.delete("/api/internships/:id", (req, res) => {
    const result = db.prepare(
        "DELETE FROM internships WHERE id = ?"
    ).run(req.params.id);

    if (result.changes === 0) {
        return res.status(404).json({
            success: false,
            error: "Internship not found"
        });
    }

    res.json({
        success: true,
        message: "Internship deleted successfully"
    });
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
