import mongoose from "mongoose";
import CaseFile from "../models/caseFileModel.js";

export const createCaseFile = async (req, res) => {
  try {
    const photos = req.files ? req.files.map((file) => file.path) : [];

    const caseFile = new CaseFile({
      caseId: req.body.caseId,
      category: req.body.category,
      species: req.body.species,
      initialClinicalPresentation: req.body.initialClinicalPresentation,
      clinicalObservations: req.body.clinicalObservations,
      managementJourney: req.body.managementJourney,
      challenges: req.body.challenges,
      photographicDocumentation: photos,
      finalOutcome: req.body.finalOutcome,
    });

    await caseFile.save();

    res.status(201).json({
      success: true,
      caseFile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.code === 11000 ? "Case ID already exists" : error.message,
    });
  }
};

export const getCaseFiles = async (req, res) => {
  try {
    const caseFiles = await CaseFile.find().sort({
      createdAt: -1,
    });

    res.json(caseFiles);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSingleCaseFile = async (req, res) => {
  try {
    // Accept either the public Case ID (e.g. "AH-001") or the Mongo _id
    let caseFile = await CaseFile.findOne({ caseId: req.params.id });

    if (!caseFile && mongoose.isValidObjectId(req.params.id)) {
      caseFile = await CaseFile.findById(req.params.id);
    }

    if (!caseFile) {
      return res.status(404).json({
        success: false,
        message: "Case file not found",
      });
    }

    res.json(caseFile);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateCaseFile = async (req, res) => {
  try {
    const existing = await CaseFile.findById(req.params.id);

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Case file not found",
      });
    }

    let photos = existing.photographicDocumentation || [];

    if (req.files && req.files.length > 0) {
      photos = req.files.map((file) => file.path);
    }

    const updateData = {
      caseId: req.body.caseId,
      category: req.body.category,
      species: req.body.species,
      initialClinicalPresentation: req.body.initialClinicalPresentation,
      clinicalObservations: req.body.clinicalObservations,
      managementJourney: req.body.managementJourney,
      challenges: req.body.challenges,
      finalOutcome: req.body.finalOutcome,
      photographicDocumentation: photos,
    };

    const updated = await CaseFile.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true },
    );

    res.json({
      success: true,
      caseFile: updated,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.code === 11000 ? "Case ID already exists" : error.message,
    });
  }
};

export const deleteCaseFile = async (req, res) => {
  try {
    await CaseFile.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Case file deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
