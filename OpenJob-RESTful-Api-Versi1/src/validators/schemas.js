const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('jobseeker', 'employer', 'admin').default('jobseeker').optional(),
}).options({ allowUnknown: false });

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const refreshTokenSchema = Joi.object({
  refreshToken: Joi.string().required(),
});

const companySchema = Joi.object({
  name: Joi.string().min(2).max(200).required(),
  description: Joi.string().allow('', null).optional(),
  industry: Joi.string().allow('', null).optional(),
  location: Joi.string().allow('', null).optional(),
  website: Joi.string().uri().allow('', null).optional(),
  logo_url: Joi.string().allow('', null).optional(),
  size: Joi.string().allow('', null).optional(),
  founded_year: Joi.number().integer().min(1800).max(new Date().getFullYear()).allow(null).optional(),
}).options({ allowUnknown: false });

const categorySchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  description: Joi.string().allow('', null).optional(),
}).options({ allowUnknown: false });

const jobSchema = Joi.object({
  title: Joi.string().min(3).max(200).required(),
  description: Joi.string().required(),
  requirements: Joi.string().allow('', null).optional(),
  salary_min: Joi.number().min(0).allow(null).optional(),
  salary_max: Joi.number().min(0).allow(null).optional(),
  location: Joi.string().allow('', null).optional(),
  type: Joi.string().valid('full-time', 'part-time', 'contract', 'internship', 'remote').allow(null, '').optional(),
  company_id: Joi.string().required(),
  category_id: Joi.string().allow('', null).optional(),
  is_active: Joi.boolean().default(true).optional(),
}).options({ allowUnknown: false });

const applicationSchema = Joi.object({
  job_id: Joi.string().required(),
  cover_letter: Joi.string().allow('', null).optional(),
  resume_url: Joi.string().allow('', null).optional(),
}).options({ allowUnknown: false });

const updateApplicationSchema = Joi.object({
  status: Joi.string().valid('pending', 'reviewed', 'interview', 'offered', 'rejected', 'accepted').required(),
  notes: Joi.string().allow('', null).optional(),
}).options({ allowUnknown: false });

module.exports = {
  registerSchema,
  loginSchema,
  refreshTokenSchema,
  companySchema,
  categorySchema,
  jobSchema,
  applicationSchema,
  updateApplicationSchema,
};
