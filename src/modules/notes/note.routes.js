import { Router } from "express";
import * as NC from "./note.controller.js";
import { auth } from "../../middleware/auth.middleware.js";

const router = Router();

router.post("/", auth, NC.addNote);
router.patch("/all", auth, NC.updateAllTitles);
router.get("/paginate-sort", auth, NC.paginateNotes);
router.get("/note-by-content", auth, NC.getNoteByContent);
router.get("/note-with-user", auth, NC.notesWithUser);
router.get("/aggregate", auth, NC.aggregateNotes);

router
  .route("/:noteId")
  .patch(auth, NC.updateNote)
  .delete(auth, NC.deleteNote);

router.put("/replace/:noteId", auth, NC.replaceNote);
router.get("/:id", auth, NC.getNoteById);

router.delete("/", auth, NC.deleteAllNotes);

export default router;
