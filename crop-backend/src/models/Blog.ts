import { Model } from "objection";

export default class Blog extends Model {
  id!: string;
  title!: string;
  sub_title!: string;
  content!: string;
  banner_image!: string;
  author!: string;
  category!: string;
  published_date?: string;
  is_active!: boolean;

  static get tableName() {
    return "blogs";
  }
}
