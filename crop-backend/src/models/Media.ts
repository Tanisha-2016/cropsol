export type MediaType = "image" | "video";

export interface Media {
  id: string;
  type: "image" | "video";
  title: string | null;
  description: string | null;
  url: string;
  thumbnail: string | null;
  filename: string;
  mimetype: string;
  size: number;
  category: string | null;
  created_by: string | null;

  created_at: Date;      
  updated_at?: Date | null;

  is_active: number;
}
