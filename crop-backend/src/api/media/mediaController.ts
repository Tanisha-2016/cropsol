

import { Request, Response } from "express";
import {
  createMediaRecord,
  deleteMediaRecord,
  getMediaById,
  listMedia,
  updateMediaRecord,
} from "./mediaService";

export const list = async (req: Request, res: Response) => {
  const data = await listMedia();
  return res.json({ success: true, data });
};

export const getOne = async (req: Request, res: Response) => {
  const item = await getMediaById(Number(req.params.id));
  if (!item)
    return res.status(404).json({ success: false, message: "Not found" });

  return res.json({ success: true, data: item });
};

export const upload = async (req: any, res: Response) => {
  if (!req.file)
    return res.status(400).json({ success: false, message: "File required" });

  const type = req.file.mimetype.startsWith("video") ? "video" : "image";

  const record = await createMediaRecord({
    type,
    title: req.body.title,
    description: req.body.description,
    url: `/uploads/${req.file.filename}`,
    filename: req.file.filename,
    mimetype: req.file.mimetype,
    size: req.file.size,
    category: req.body.category,
    created_by: req.admin?.admin_id || null,
  });

  return res.status(201).json({ success: true, data: record });
};

export const update = async (req: any, res: Response) => {
  try {
    if (!req.body) req.body = {};

    const data: any = {
      title: req.body.title || "",
      description: req.body.description || "",
      category: req.body.category || "",
      updated_at: new Date(),
    };

    // If a new file is uploaded
    if (req.file) {
      data.url = `/uploads/${req.file.filename}`;
      data.filename = req.file.filename;
      data.mimetype = req.file.mimetype;
      data.size = req.file.size;
      data.type = req.file.mimetype.startsWith("video") ? "video" : "image";
    }

    const ok = await updateMediaRecord(Number(req.params.id), data);

    if (!ok)
      return res.status(404).json({ success: false, message: "Not found" });

    return res.json({ success: true, message: "Updated" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};



export const remove = async (req: Request, res: Response) => {
  const ok = await deleteMediaRecord(Number(req.params.id));
  if (!ok)
    return res.status(404).json({ success: false, message: "Not found" });

  return res.json({ success: true, message: "Deleted" });
};
