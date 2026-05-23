const notes = require("../data/notes");


// Get All Notes
const getNotes = (req, res) => {

    res.json(notes);
};


// Add Note
const addNote = (req, res) => {

    const newNote = {
        id: notes.length + 1,
        title: req.body.title
    };

    notes.push(newNote);

    res.status(201).json({
        message: "Note Added",
        note: newNote
    });
};


// Delete Note
const deleteNote = (req, res) => {

    const id = parseInt(req.params.id);

    const index = notes.findIndex(note => note.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Note Not Found"
        });
    }

    const deletedNote = notes.splice(index, 1);

    res.json({
        message: "Note Deleted",
        note: deletedNote
    });
};


module.exports = {
    getNotes,
    addNote,
    deleteNote
};