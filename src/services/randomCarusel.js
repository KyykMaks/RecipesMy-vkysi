import Recipes from '../models/Recipe.js';

export const getCarusel = async (limit = 20) => {
  const caruselRandom = await Recipes.aggregate([{ $sample: { size: limit } }]);

  const finalRecepis =
    caruselRandom[Math.floor(Math.random() * caruselRandom.length)];
  return { finalRecepis, caruselRandom };
};
