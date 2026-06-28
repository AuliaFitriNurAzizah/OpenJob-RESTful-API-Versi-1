const { nanoid } = require('nanoid');
const CategoriesRepository = require('../repositories/categories');

const getAllCategories = async (req, res, next) => {
  try {
    const categories = await CategoriesRepository.findAll();
    res.json({ status: 'success', data: { categories } });
  } catch (err) { next(err); }
};

const getCategoryById = async (req, res, next) => {
  try {
    const category = await CategoriesRepository.findById(req.params.id);
    res.json({ status: 'success', data: { ...category } });
  } catch (err) { next(err); }
};

const createCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (!name || typeof name !== 'string' || name.trim() === '') return res.status(400).json({ status: 'failed', message: '"name" is required and must be a string' });
    const id = `category-${nanoid(16)}`;
    const category = await CategoriesRepository.create({ id, name, description });
    res.status(201).json({ status: 'success', data: { ...category } });
  } catch (err) { next(err); }
};

const updateCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (!name || typeof name !== 'string' || name.trim() === '') return res.status(400).json({ status: 'failed', message: '"name" is required and must be a string' });
    await CategoriesRepository.update(req.params.id, { name, description });
    res.json({ status: 'success', message: 'Category updated successfully' });
  } catch (err) { next(err); }
};

const deleteCategory = async (req, res, next) => {
  try {
    await CategoriesRepository.delete(req.params.id);
    res.json({ status: 'success', message: 'Category deleted successfully' });
  } catch (err) { next(err); }
};

module.exports = { getAllCategories, getCategoryById, createCategory, updateCategory, deleteCategory };
