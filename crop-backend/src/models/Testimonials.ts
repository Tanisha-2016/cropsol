import { Model } from "objection";

export default class Testimonial extends Model {
  id!: number;
  title!: string;
  message!: string;
  testimonial_name!: string;

  static get tableName() {
    return "testimonials";
  }
}
