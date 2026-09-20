import { Schema, model } from "mongoose";
import { IExampleDocument } from "./types";

const exampleSchema = new Schema<IExampleDocument>(
  {
    name: { type: String, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const ExampleModel = model<IExampleDocument>("Example", exampleSchema);
