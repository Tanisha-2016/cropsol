import { Request, Response } from "express";
import { AudioService } from "./audioService";

export const createAudio = async (req: any, res: Response) => {
  try {
    const { title } = req.body;

    if (!title || !req.files?.audio) {
      return res.status(400).json({ message: "Title & audio file required" });
    }

    const image = req.files?.image?.[0]?.filename || null;
    const audio = req.files?.audio?.[0]?.filename;

    const newAudio = await AudioService.createAudio({
      title,
      image,
      audio,
      duration: req.body.duration,
      is_featured: req.body.is_featured,
      created_by: req.admin?.admin_id,
    });

    return res.json({
      success: true,
      audio: newAudio,
      message: "Audio uploaded successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getAudios = async (req: Request, res: Response) => {
  try {
    const audios = await AudioService.getAllAudios();
    return res.json({ success: true, audios });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

export const getFeaturedAudios = async (req: Request, res: Response) => {
  try {
    const audios = await AudioService.getFeaturedAudios();
    return res.json({ success: true, audios });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};

export const deleteAudio = async (req: Request, res: Response) => {
  try {
    await AudioService.deleteAudio(req.params.id);
    return res.json({ success: true, message: "Audio deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};
export const updateAudio = async (req: any, res: Response) => {
  try {
    const id = req.params.id;
    const { title } = req.body;

    if (!title) return res.status(400).json({ message: "Title required" });

    const updatedData: any = { title };

    if (req.files?.image?.[0]?.filename) updatedData.image = req.files.image[0].filename;
    if (req.files?.audio?.[0]?.filename) updatedData.audio = req.files.audio[0].filename;

    await AudioService.updateAudio(id, updatedData);

    return res.json({ success: true, message: "Audio updated" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};
