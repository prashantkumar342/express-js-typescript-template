import { Document } from "mongoose";

export interface IExampleDocument extends Document {
  name: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
