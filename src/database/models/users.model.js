import { model, Schema } from "mongoose";

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    age: {
      type: Number,
      required: true,
      min: [18, "Age must be at least 18"],
      max: [60, "Age must be at most 60"],
    },
  },
  {
    id: false,
    toJSON: {
      getters: true,
    },
    toObject: {
      getters: true,
    },
  },
);

userSchema.index({ email: 1 }, { unique: true, name: "idx_email_unique" });

const Users = model("Users", userSchema);
export default Users;
