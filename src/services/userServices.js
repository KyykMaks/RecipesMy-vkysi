import User from '../models/User.js';

export async function getCurrentUserService(userId) {
  const user = await User.findById(userId).select('name role');

  if (!user) return null;

  const { name,role } = user;
  const initial = name?.[0].toUpperCase() || '';

  return { name,role, initial };
}
