const evaluationService = require('../services/evaluationService');
const supabaseService = require('../services/supabaseService');

const evaluateAnswer = async (req, res) => {
  try {
    const { question, answer } = req.body;
    const userId = req.user.id;

    if (!question || !answer) {
      return res.status(400).json({ error: 'Question and answer are required' });
    }

    // Get evaluation from AI service
    const evaluationResult = await evaluationService.evaluateAnswer(question, answer);

    // Save to Supabase
    const { data, error } = await supabaseService.saveEvaluation({
      user_id: userId,
      question,
      answer,
      evaluation_result: evaluationResult
    });

    if (error) {
      return res.status(500).json({ error: 'Failed to save evaluation' });
    }

    res.json({
      id: data[0].id,
      evaluation: evaluationResult
    });
  } catch (error) {
    console.error('Evaluation error:', error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  evaluateAnswer
};
