import knex from "../../config/database";
import { Audio } from "../../models/Audio";
import { v4 as uuidv4 } from "uuid";

export class AudioService {
  static async createAudio(data: any): Promise<Audio> {
    const id = uuidv4();

    const audioData = {
      id,
      title: data.title,
      image: data.image || null,
      audio: data.audio,
      duration: data.duration || null,
      is_featured: data.is_featured || false,
      is_active: true,
      created_by: data.created_by || null,
    };

    await knex("audios").insert(audioData);
    return audioData as Audio;
  }

  static async getAllAudios() {
    return knex("audios")
      .select("*")
      .orderBy("created_at", "desc");
  }

  static async getFeaturedAudios() {
    return knex("audios")
      .where({ is_featured: true, is_active: true })
      .orderBy("created_at", "desc");
  }

  static async deleteAudio(id: string) {
    return knex("audios").where({ id }).del();
  }

  // ✅ FIXED — using knex NOT prisma
  static async updateAudio(id: string, data: any) {
    return knex("audios")
      .where({ id })
      .update(data);
  }
}
