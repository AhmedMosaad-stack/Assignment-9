import { Router } from "express";
import * as services from "./notes.services.js";
import { authenticate } from "../../Middlewares/index.js";

const noteController = Router();

noteController.post("/create", authenticate, async (req, res) => {
  // Logic to create a new note will go here.
  const result = await services.createNote(req.body, req.user);
  res.status(201).json({ message: "success", note: result });
});

noteController.patch("/all", authenticate, async (req, res) => {
  await services.updateAllNotes(req.body, req.user);
  res.status(200).json({ message: "All notes updated" });
});

noteController.patch("/:noteId", authenticate, async (req, res) => {
  const { noteId } = req.params;
  const result = await services.updateNote(noteId, req.body, req.user);
  res.status(200).json({ message: "success", note: result });
});

noteController.put("/replace/:noteId", authenticate, async (req, res) => {
  const { noteId } = req.params;
  const result = await services.replaceNote(noteId, req.body, req.user);
  res.status(200).json({ message: "success", note: result });
});

noteController.delete("/:noteId", authenticate, async (req, res) => {
  const { noteId } = req.params;
  const result = await services.deleteNote(noteId, req.user);
  res.status(200).json({ message: "Note deleted", result });
});

noteController.get("/paginate-sort", authenticate, async (req, res) => {
  const result = await services.paginateNotes(req.query, req.user);
  res.status(200).json({ message: "success", notes: result });
});

noteController.get("/aggregate", authenticate, async (req, res) => {
  const result = await services.aggregateNotes(req.query.title, req.user);
  res.status(200).json({ message: "success", notes: result });
});

noteController.get("/note-with-user", authenticate, async (req, res) => {
  const result = await services.getNotesWithUser(req.user);
  res.status(200).json({ message: "success", notes: result });
});

noteController.get("/note-by-content", authenticate, async (req, res) => {
  const result = await services.getNoteByContent(req.query.content, req.user);
  res.status(200).json({ message: "success", note: result });
});

noteController.get("/:id", authenticate, async (req, res) => {
  const { id } = req.params;
  const result = await services.getNoteById(id, req.user);
  res.status(200).json({ message: "success", note: result });
});
noteController.delete("/", authenticate, async (req, res) => {
  await services.deleteAllNotes(req.user);
  res.status(200).json({ message: "Deleted" });
});
export default noteController;
