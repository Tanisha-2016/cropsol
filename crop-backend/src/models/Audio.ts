export interface Audio {
  id: string;
  title: string;
  image?: string;
  audio: string;
  duration?: string;
  is_featured?: boolean;
  is_active?: boolean;
  created_by?: string;
  created_at?: Date;
  updated_at?: Date;
}
