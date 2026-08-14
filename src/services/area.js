import { Area } from '../models/Area.js';

export const getArea = async () => {
  
  return await Area.find();
};
