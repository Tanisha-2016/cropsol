// import Joi from "joi";

// export const registerSchema = Joi.object({
//   name: Joi.string().required(),
//   email: Joi.string().email().required(),
//   mobile: Joi.string()
//     .pattern(/^[0-9]{10}$/)
//     .required()
//     .messages({
//       "string.pattern.base": "Mobile number must be 10 digits",
//     }),
//   password: Joi.string().min(6).required(),
//   country: Joi.string().required(),     // ISO2
//   province: Joi.string().required(),
//   city: Joi.string().required(),
//   category: Joi.string().required(),
//   crop_product: Joi.string().required(),
//   land_size: Joi.string().required(),
//   crop_production_last_year: Joi.string().required(),
// });





import Joi from "joi";

export const registerSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  mobile: Joi.string().pattern(/^[0-9]{10}$/).required(),
  password: Joi.string().min(6).required(),

  country: Joi.string().required(),
  province: Joi.string().required(),
  city: Joi.string().required(),

  // category: Joi.array().items(Joi.number()).min(1).required(),
  // crop_product: Joi.array().items(Joi.number()).min(1).required(),
  category: Joi.alternatives().try(
  Joi.number(),          // single value
  Joi.array().items(Joi.number())  // array
),
crop_product: Joi.alternatives().try(
  Joi.number(),
  Joi.array().items(Joi.number())
)
,

  land_size: Joi.string().required(),
  crop_production_last_year: Joi.string().required(),
});


