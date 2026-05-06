import mongoose from "mongoose";

const matchStatusEnum = ["scheduled", "live", "finished"];

const matchSchema = new mongoose.Schema(
  {
    sport: {
      type: String,
      required: true,
      trim: true,
    },

    homeTeam: {
      type: String,
      required: true,
      trim: true,
    },

    awayTeam: {
      type: String,
      required: true,
      trim: true,
    },

    status: {
      type: String,
      enum: matchStatusEnum,
      default: "scheduled",
    },

    startTime: {
      type: Date,
      required: true,
    },

    endTime: {
      type: Date,
      required: true,
    },

    homeScore: {
      type: Number,
      default: 0,
    },

    awayScore: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

matchSchema.index({ status: 1 });

const Match = mongoose.model("Match", matchSchema);

export default Match;
