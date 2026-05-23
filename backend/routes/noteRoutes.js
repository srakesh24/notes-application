const express = require("express");

const router = express.Router();

const {
    getNotes,
    addNote,
    deleteNote
} = require("../controllers/noteController");


// GET NOTES
router.get("/", getNotes);


// ADD NOTE
router.post("/", addNote);


// DELETE NOTE
router.delete("/:id", deleteNote);


module.exports = router;