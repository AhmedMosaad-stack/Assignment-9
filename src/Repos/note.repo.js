import { Notes } from "../database/models/index.js";
import { BaseRepository } from "./base.repo.js";

export class NoteRepository extends BaseRepository {
  constructor() {
    super(Notes);
  }
}

/** @type {NoteRepository} */
const noteRepository = new NoteRepository();

export default noteRepository;
