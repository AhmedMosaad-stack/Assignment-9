import { Users } from "../database/models/index.js";
import { BaseRepository } from "./base.repo.js";

export class UserRepository extends BaseRepository {
    constructor() {
        super(Users);
    }
}

/** @type {UserRepository} */
const userRepository = new UserRepository();

export default userRepository;