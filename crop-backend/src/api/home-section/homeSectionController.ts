// src/api/homeSection/homeSectionController.ts

import { Request, Response } from "express";
import {
  getHomeSectionData,
  saveHomeSectionData,
  updateHomeSectionById,
  deleteHomeSectionById,
} from "./homeSectionService";

export const getHomeSection = async (req: Request, res: Response) => {
  try {
    const data = await getHomeSectionData();

    return res.status(200).json({
      success: true,
      message: "Home section fetched successfully",
      data,
    });
  } catch (error) {
    console.error("HOME GET ERROR:", error);
    return res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

// CREATE
export const createHomeSection = async (req: Request, res: Response) => {
  try {
    const { title, description } = req.body;

    const files = req.files as {
      home_banner_image?: Express.Multer.File[];
      home_video?: Express.Multer.File[];
    };

    const bannerImage = files?.home_banner_image?.[0];
    const videoFile = files?.home_video?.[0];

    const payload = {
      title,
      description,
      home_banner_image: bannerImage ? `/uploads/${bannerImage.filename}` : undefined,
home_video: videoFile ? `/uploads/${videoFile.filename}` : undefined,

    };

    const saved = await saveHomeSectionData(payload);

    res.status(201).json({
      success: true,
      message: "Home section created",
      data: saved,
    });
  } catch (error) {
    console.error("CREATE ERROR:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};



// UPDATE
export const updateHomeSection = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    const files = req.files as {
      home_banner_image?: Express.Multer.File[];
      home_video?: Express.Multer.File[];
    };

    const payload: any = {
      title,
      description,
    };

    if (files.home_banner_image) {
      payload.home_banner_image = `/uploads/${files.home_banner_image[0].filename}`;
    }

    if (files.home_video) {
      payload.home_video = `/uploads/${files.home_video[0].filename}`;
    }

    const updated = await updateHomeSectionById(Number(id), payload);

    res.status(200).json({
      success: true,
      message: "Home section updated",
      data: updated,
    });
  } catch (error) {
    console.error("UPDATE ERROR:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};



// DELETE
export const deleteHomeSection = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await deleteHomeSectionById(Number(id));

    return res.status(200).json({
      success: true,
      message: "Home section deleted",
    });
  } catch (error) {
    console.error("HOME DELETE ERROR:", error);
    return res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
