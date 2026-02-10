import Note from "../../DB/models/note.model.js";
import mongoose from "mongoose";

// Create note
export const addNote = async (req, res) => {
  const note = await Note.create({
    ...req.body,
    userId: req.userId
  });
  res.json(note);
};

// Update note
export const updateNote = async (req, res) => {
  const note = await Note.findOneAndUpdate(
    { _id: req.params.noteId, userId: req.userId },
    req.body,
    { new: true }
  );
  res.json(note);
};

// Replace note
export const replaceNote = async (req, res) => {
  const result = await Note.replaceOne(
    { _id: req.params.noteId, userId: req.userId },
    { ...req.body, userId: req.userId }
  );
  res.json(result);
};

// Update all titles
export const updateAllTitles = async (req, res) => {
  const result = await Note.updateMany(
    { userId: req.userId },
    { title: req.body.title }
  );
  res.json(result);
};

// Delete note
export const deleteNote = async (req, res) => {
  const note = await Note.findOneAndDelete({
    _id: req.params.noteId,
    userId: req.userId
  });
  res.json(note);
};

// Pagination + sort
export const paginateNotes = async (req, res) => {
  const { page = 1, limit = 3 } = req.query;

  const notes = await Note.find({ userId: req.userId })
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  res.json(notes);
};

// Get note by id
export const getNoteById = async (req, res) => {
  const note = await Note.findOne({
    _id: req.params.id,
    userId: req.userId
  });
  res.json(note);
};

// Get note by content
export const getNoteByContent = async (req, res) => {
  const note = await Note.findOne({
    content: req.query.content,
    userId: req.userId
  });
  res.json(note);
};

// Populate user
export const notesWithUser = async (req, res) => {
  const notes = await Note.find({ userId: req.userId })
    .select("title userId createdAt")
    .populate("userId", "email");

  res.json(notes);
};

// Aggregation + search
export const aggregateNotes = async (req, res) => {
  const notes = await Note.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(req.userId),
        title: { $regex: req.query.title || "", $options: "i" }
      }
    },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user"
      }
    },
    { $unwind: "$user" },
    {
      $project: {
        title: 1,
        content: 1,
        "user.name": 1,
        "user.email": 1
      }
    }
  ]);

  res.json(notes);
};

// Delete all notes
export const deleteAllNotes = async (req, res) => {
  const result = await Note.deleteMany({ userId: req.userId });
  res.json(result);
};
