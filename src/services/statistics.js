import Recipes from '../models/Recipe.js';

export const pipelines = {
  category: [
    {
      $group: {
        _id: '$category',
        total: { $sum: 1 },
      },
    },
    {
      $lookup: {
        from: 'categories',
        localField: '_id',
        foreignField: '_id',
        as: 'category',
      },
    },
    { $unwind: '$category' },
    {
      $project: {
        _id: 1,
        total: 1,
        name: '$category.name',
      },
    },
  ],

  area: [
  {
    $group: {
      _id: '$area',
      total: { $sum: 1 },
    },
  },
  {
    $lookup: {
      from: 'areas',
      localField: '_id',
      foreignField: 'name',
      as: 'area',
    },
  },
  { $unwind: '$area' },
  {
    $project: {
      _id: 1,
      total: 1,
      name: '$area.name',
    },
  },
],

  ingredients: [
    { $unwind: '$ingredients' },
    {
      $group: {
        _id: '$ingredients.id',
        total: { $sum: 1 },
      },
    },
    {
      $lookup: {
        from: 'ingredients',
        localField: '_id',
        foreignField: '_id',
        as: 'ingredient',
      },
    },
    { $unwind: '$ingredient' },
    {
      $project: {
        _id: 1,
        total: 1,
        name: '$ingredient.name',
      },
    },
  ],
};

export const getStatistics = async (type) => {
  return pipelines[type] ? Recipes.aggregate(pipelines[type]) : [];
};
