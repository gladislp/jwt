import Note from "../models/Note.js";

// CREATE
export const createNote = async (req, res) => {
  const { title, content } = req.body;

  const note = await Note.create({
    title,
    content,
    user: req.user.id
  });

  res.json({ message: "Note dibuat", data: note });
};

// READ (ALL)
export const getNotes = async (req, res) => {
  const notes = await Note.find({ user: req.user.id });
  res.json(notes);
};

// UPDATE
export const updateNote = async (req, res) => {
  const { id } = req.params;

  const note = await Note.findOneAndUpdate(
    { _id: id, user: req.user.id },
    req.body,
    { new: true }
  );

  res.json({ message: "Note diupdate", data: note });
};

// DELETE
export const deleteNote = async (req, res) => {
  const { id } = req.params;

  await Note.findOneAndDelete({ _id: id, user: req.user.id });

  res.json({ message: "Note dihapus" });
};