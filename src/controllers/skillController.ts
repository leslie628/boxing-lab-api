import type { Request, Response } from "express";
import {
  getSkills,
  updateSkillStatus as updateSkillStatusService,
} from "../services/skillService.js";
import { createSkill } from "../services/skillService.js";

export const getAllSkills = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  try {
    const skills = await getSkills();
    res.status(200).json(skills);
  } catch (error) {
    console.error("Failed to fetch skills:", error);

    res.status(500).json({
      message: "Failed to fetch skills.",
    });
  }
};

export const updateSkillStatus = async (req: Request, res: Response) => {
  try {
    const { status } = req.body;

    if (status !== null && status !== "natural" && status !== "needs-work") {
      return res.status(400).json({ message: "Invalid skill status" });
    }
    const skillId = req.params.id;
    if (typeof skillId !== "string") {
      return res.status(400).json({ message: "Invalid skill ID" });
    }
    const skill = await updateSkillStatusService(skillId, status);

    if (!skill) {
      return res.status(404).json({ message: "Skill not found" });
    }

    return res.json(skill);
  } catch (error) {
    return res.status(500).json({ message: "Failed to update skill status" });
  }
};

export const createSkillController = async (req: Request, res: Response) => {
  try {
    const { name, description, category } = req.body;

    if (!name?.trim() || !description?.trim() || !category?.trim()) {
      res.status(400).json({
        message: "Name, description and category are required.",
      });
      return;
    }

    const skill = await createSkill({
      name: name.trim(),
      description: description.trim(),
      category: category.trim(),
    });

    res.status(201).json(skill);
  } catch (error) {
    console.error("Error creating skill:", error);

    res.status(500).json({
      message: "Failed to create skill.",
    });
  }
};
