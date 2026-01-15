import mongoose, { Document, Model, Schema } from "mongoose";

export interface ProjectDocument extends Document {
  name: string;
  description?: string;
  status: "active" | "completed" | "on-hold";
  ownerId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const projectSchema = new Schema<ProjectDocument>(
  {
    name: { type: String, required: true },
    description: { type: String },
    status: { type: String, enum: ["active", "completed", "on-hold"], default: "active" },
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

projectSchema.set("toJSON", {
  transform: (_doc, ret) => {
    delete ret.__v;
    return ret;
  },
});

export const Project: Model<ProjectDocument> = mongoose.model<ProjectDocument>(
  "Project",
  projectSchema
);
