// src/models/Contact.ts

export interface Contact {
  id?: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  created_at?: Date;
}
