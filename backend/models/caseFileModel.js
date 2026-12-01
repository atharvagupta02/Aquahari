import mongoose from "mongoose";

const caseFileSchema = new mongoose.Schema(
  {
    caseId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    species: {
      type: String,
      required: true,
      trim: true,
    },

    initialClinicalPresentation: {
      type: String,
      required: true,
    },

    clinicalObservations: {
      type: String,
      required: true,
    },

    managementJourney: {
      type: String,
      required: true,
    },

    challenges: {
      type: String,
      required: true,
    },

    photographicDocumentation: [
      {
        type: String,
      },
    ],

    finalOutcome: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model("CaseFile", caseFileSchema);
