import { Schema, model, Document } from "mongoose";

export interface IPasswordResetToken extends Document {
  userId: Schema.Types.ObjectId;
  token: string;
  expiresAt: Date;
  createdAt: Date;
}

const passwordResetTokenSchema =
  new Schema<IPasswordResetToken>(
    {
      userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },

      token: {
        type: String,
        required: true,
      },

      expiresAt: {
        type: Date,
        required: true,
      },
    },
    {
      timestamps: true,
    }
  );

// MongoDB automatically removes expired documents
passwordResetTokenSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 }
);

export const PasswordResetToken =
  model<IPasswordResetToken>(
    "PasswordResetToken",
    passwordResetTokenSchema
  );