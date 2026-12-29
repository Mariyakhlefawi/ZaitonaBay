
const express = require("express");
const db = require("../config/db");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

// Get all places
router.get("/", async (req, res) => {
  try {
    const [places] = await db.execute(
      "SELECT * FROM places ORDER BY created_at DESC"
    );

    res.json(places);
  } catch (error) {
    console.error("Get places error:", error);
    res.status(500).json({ message: "Failed to retrieve places" });
  }
});

// Get places by category
router.get("/category/:category", async (req, res) => {
  try {
    const allowedCategories = ["restaurant", "hotel", "tourist"];

    if (!allowedCategories.includes(req.params.category)) {
      return res.status(400).json({ message: "Invalid category" });
    }

    const [places] = await db.execute(
      "SELECT * FROM places WHERE category = ? ORDER BY created_at DESC",
      [req.params.category]
    );

    res.json(places);
  } catch (error) {
    console.error("Get places by category error:", error);
    res.status(500).json({ message: "Failed to retrieve places" });
  }
});

// Get one place
router.get("/:id", async (req, res) => {
  try {
    const [places] = await db.execute(
      "SELECT * FROM places WHERE id = ?",
      [req.params.id]
    );

    if (places.length === 0) {
      return res.status(404).json({ message: "Place not found" });
    }

    res.json(places[0]);
  } catch (error) {
    console.error("Get place error:", error);
    res.status(500).json({ message: "Failed to retrieve place" });
  }
});

// Add a place - Admin only
router.post("/", verifyToken, isAdmin, async (req, res) => {
  try {
    const { name, description, category, location, image } = req.body;

    if (!name || !description || !category || !location) {
      return res.status(400).json({ message: "Required fields are missing" });
    }

    if (!["restaurant", "hotel", "tourist"].includes(category)) {
      return res.status(400).json({ message: "Invalid category" });
    }

    const [result] = await db.execute(
      `INSERT INTO places (name, description, category, location, image, created_by)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, description, category, location, image || null, req.user.id]
    );

    res.status(201).json({
      message: "Place created successfully",
      id: result.insertId
    });
  } catch (error) {
    console.error("Create place error:", error);
    res.status(500).json({ message: "Failed to create place" });
  }
});

// Update a place - Admin only
router.put("/:id", verifyToken, isAdmin, async (req, res) => {
  try {
    const { name, description, category, location, image } = req.body;

    if (!name || !description || !category || !location) {
      return res.status(400).json({ message: "Required fields are missing" });
    }

    if (!["restaurant", "hotel", "tourist"].includes(category)) {
      return res.status(400).json({ message: "Invalid category" });
    }

    const [result] = await db.execute(
      `UPDATE places
       SET name = ?, description = ?, category = ?, location = ?, image = ?
       WHERE id = ?`,
      [name, description, category, location, image || null, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Place not found" });
    }

    res.json({ message: "Place updated successfully" });
  } catch (error) {
    console.error("Update place error:", error);
    res.status(500).json({ message: "Failed to update place" });
  }
});

// Delete a place - Admin only
router.delete("/:id", verifyToken, isAdmin, async (req, res) => {
  try {
    const [result] = await db.execute(
      "DELETE FROM places WHERE id = ?",
      [req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Place not found" });
    }

    res.json({ message: "Place deleted successfully" });
  } catch (error) {
    console.error("Delete place error:", error);
    res.status(500).json({ message: "Failed to delete place" });
  }
});

module.exports = router;
