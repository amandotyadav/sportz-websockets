import mongoose from "mongoose";

const commentarySchema = new mongoose.Schema(
  {
    matchId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Match",
      required: true,
    },

    minute: {
      type: Number,
      required: true,
    },

    sequence: {
      type: Number,
      required: true,
    },

    period: {
      type: String,
    },

    eventType: {
      type: String,
      required: true,
    },

    actor: {
      type: String,
    },

    team: {
      type: String,
    },

    message: {
      type: String,
      required: true,
    },

    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },

    tags: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  },
);

commentarySchema.index({ matchId: 1, sequence: 1 });

const Commentary = mongoose.model("Commentary", commentarySchema);

export default Commentary;
