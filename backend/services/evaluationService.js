/**
 * Evaluation Service - Handles AI-powered answer evaluation
 * Currently uses mock data, but can be extended to use real LLM APIs
 */

const evaluateAnswer = async (question, answer) => {
  // Mock evaluation - replace with actual LLM integration
  // This is a placeholder that returns a structured response
  
  try {
    // In production, integrate with OpenAI, Anthropic, or other LLM APIs
    // For now, return a mock evaluation
    
    const evaluation = {
      relevance: Math.floor(Math.random() * 40) + 60, // 60-100
      coverage: Math.floor(Math.random() * 40) + 60,
      structure: Math.floor(Math.random() * 40) + 60,
      examples: Math.floor(Math.random() * 40) + 60,
      feedback: generateMockFeedback(answer.length),
      overall_score: 0 // Will be calculated below
    };

    // Calculate overall score
    evaluation.overall_score = Math.round(
      (evaluation.relevance + evaluation.coverage + evaluation.structure + evaluation.examples) / 4
    );

    return evaluation;
  } catch (error) {
    throw new Error(`Evaluation failed: ${error.message}`);
  }
};

const generateMockFeedback = (answerLength) => {
  const feedbackTemplates = [
    'Good attempt. Consider adding more specific examples from historical context.',
    'The answer covers key points but lacks depth in certain areas. Try to expand on your reasoning.',
    'Strong coverage of the topic. Structure could be improved for better clarity.',
    'Your answer shows good understanding. Add more contemporary examples for better relevance.',
    'Well-structured answer with good examples. Focus on critical analysis for improvement.'
  ];
  
  const feedback = feedbackTemplates[Math.floor(Math.random() * feedbackTemplates.length)];
  const wordCount = Math.round(answerLength / 5);
  
  return `${feedback} Your answer contains approximately ${wordCount} words. UPSC values concise, well-articulated answers.`;
};

module.exports = {
  evaluateAnswer
};
