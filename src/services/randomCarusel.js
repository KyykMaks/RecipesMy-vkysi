import Recipes from '../models/Recipe.js';


export const getCarusel = async () => {
  const [randomIndex] = await Recipes.aggregate([{$sample:{size:1}}]);
  
  return randomIndex || null;
};