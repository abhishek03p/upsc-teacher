const supabaseService = require('../services/supabaseService');

const getHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const limit = parseInt(req.query.limit) || 10;

    const { data, error } = await supabaseService.getUserHistory(userId, limit);

    if (error) {
      return res.status(500).json({ error: 'Failed to fetch history' });
    }

    res.json({
      count: data.length,
      evaluations: data
    });
  } catch (error) {
    console.error('History error:', error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getHistory
};
