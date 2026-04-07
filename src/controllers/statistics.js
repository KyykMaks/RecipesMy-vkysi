import { getStatistics } from '../services/statistics.js';

export const getStatistiController = async (req, res) => {
  try {
    const { type } = req.query;
    const data = await getStatistics(type);

    res.json({
      status: 200,
      message: `Stats for ${type}`,
      data
    });
  } catch (err) {
    res.status(500).json({
      status: 500,
      message: "Server error",
      error: err.message
    });
  }
};
