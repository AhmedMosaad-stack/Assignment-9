import NoteRepository from "../../Repos/note.repo.js";

export async function createNote(body, user) {
  const { title, content } = body;
  const { _id: userId } = user;
  return NoteRepository.createDocument({ title, content, userId });
}

export async function updateNote(noteId, body, user) {
  const { _id: userId } = user;
  const note = await NoteRepository.findDocumentById(noteId);
  if (!note) {
    throw new Error("Note not found", { cause: { status: 404 } });
  }
  if (note.userId.toString() !== userId.toString()) {
    throw new Error("Unauthorized", { cause: { status: 403 } });
  }
  const { title, content } = body;
  let updateData = {};
  if (title) updateData.title = title;
  if (content) updateData.content = content;
  return NoteRepository.updateWithId(noteId, updateData);
}

export async function replaceNote(noteId, body, user) {
  const { _id: userId } = user;
  const note = await NoteRepository.findDocumentById(noteId);
  if (!note) {
    throw new Error("Note not found", { cause: { status: 404 } });
  }
  if (note.userId.toString() !== userId.toString()) {
    throw new Error("Unauthorized", { cause: { status: 403 } });
  }
  const { title, content } = body;
  return NoteRepository.replaceWithId(noteId, { title, content, userId });
}

export async function updateAllNotes(body, user) {
  const { title } = body;
  const { _id: userId } = user;
  const notes = await NoteRepository.findAllDocuments({ userId });
  if (!notes) {
    throw new Error("No notes found", { cause: { status: 404 } });
  }
  return NoteRepository.updateManyDocuments({ userId }, { $set: { title } });
}
export async function deleteNote(noteId, user) {
  const { _id: userId } = user;
  const note = await NoteRepository.findDocumentById(noteId);
  if (!note) {
    throw new Error("Note not found", { cause: { status: 404 } });
  }
  if (note.userId.toString() !== userId.toString()) {
    throw new Error("Unauthorized", { cause: { status: 403 } });
  }
  return NoteRepository.deleteDocument(noteId);
}
export async function paginateNotes(params, user) {
  const { _id: userId } = user;
  const { page, limit } = params;
  const sort = { createdAt: -1 };
  return NoteRepository.paginateAndSort({ userId }, page, sort, limit);
}
export async function getNoteById(noteId, user) {
  const { _id: userId } = user;
  const note = await NoteRepository.findDocumentById(noteId);
  if (!note) {
    throw new Error("Note not found", { cause: { status: 404 } });
  }
  if (note.userId.toString() !== userId.toString()) {
    throw new Error("Unauthorized", { cause: { status: 403 } });
  }
  return note;
}
export async function getNoteByContent(content, user) {
  const { _id: userId } = user;
  const note = await NoteRepository.findOneDocument({
    content: { $regex: content, $options: "i" },
  });
  if (!note) {
    throw new Error("Note not found", { cause: { status: 404 } });
  }
  if (note.userId.toString() !== userId.toString()) {
    throw new Error("Unauthorized", { cause: { status: 403 } });
  }
  return note;
}
export async function getNotesWithUser(user) {
  const { _id: userId } = user;
  return NoteRepository.model.find({ userId }).populate("userId", "email -_id");
}

export async function aggregateNotes(title, user) {
  const { _id: userId } = user;
  const notes = await NoteRepository.findAllDocuments({ userId });
  if (!notes) {
    throw new Error("No notes found", { cause: { status: 404 } });
  }
  const pipeline = [
    {
      $match: {
        userId,
        title: { $regex: title, $options: "i" },
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user",
      },
    },
    { $unwind: "$user" },
    {
      $project: {
        title: 1,
        _id: 0,
        createdAt: 1,
        userId: 1,
        "user.name": 1,
        "user.email": 1,
      },
    },
  ];
  return NoteRepository.findByAggregate(pipeline);
}
export async function deleteAllNotes(user){
  const { _id: userId } = user;
  const notes = await NoteRepository.findAllDocuments({ userId });
  if (!notes) {
    throw new Error("No notes found", { cause: { status: 404 } });
  }
  return NoteRepository.deleteManyDocuments({ userId });
}