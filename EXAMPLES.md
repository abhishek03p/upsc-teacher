// Example usage of the API from the frontend

import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Get auth token from Supabase
const getToken = async (supabase) => {
  const { data: { session } } = await supabase.auth.getSession();
  return session?.access_token;
};

// Example 1: Evaluate Answer
export async function evaluateAnswerExample(supabase, question, answer) {
  try {
    const token = await getToken(supabase);
    
    const response = await axios.post(
      `${API_URL}/api/evaluate`,
      { question, answer },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    console.log('Evaluation Result:', response.data.evaluation);
    // {
    //   id: "uuid...",
    //   evaluation: {
    //     relevance: 85,
    //     coverage: 80,
    //     structure: 82,
    //     examples: 75,
    //     overall_score: 80,
    //     feedback: "..."
    //   }
    // }
  } catch (error) {
    console.error('Error evaluating answer:', error.message);
  }
}

// Example 2: Upload Image and Extract Text
export async function uploadImageExample(supabase, imageFile) {
  try {
    const token = await getToken(supabase);
    const formData = new FormData();
    formData.append('image', imageFile);

    const response = await axios.post(
      `${API_URL}/api/upload`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      }
    );

    console.log('Extracted Text:', response.data.extractedText);
    // Returns: "The Constitution of India is..."
  } catch (error) {
    console.error('Error uploading image:', error.message);
  }
}

// Example 3: Get Evaluation History
export async function getHistoryExample(supabase, limit = 10) {
  try {
    const token = await getToken(supabase);

    const response = await axios.get(
      `${API_URL}/api/history?limit=${limit}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    console.log('History:', response.data.evaluations);
    // Returns array of past evaluations
    response.data.evaluations.forEach(evaluation => {
      console.log(`Q: ${evaluation.question}`);
      console.log(`Score: ${evaluation.evaluation_result.overall_score}`);
      console.log(`Date: ${evaluation.created_at}`);
    });
  } catch (error) {
    console.error('Error fetching history:', error.message);
  }
}

// Example 4: Handle Authentication
export async function authenticationExample(supabase) {
  // Sign in with Google
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
  });

  if (error) {
    console.error('Error signing in:', error.message);
    return;
  }

  // Get current session
  const { data: { session } } = await supabase.auth.getSession();
  console.log('Current user:', session?.user?.email);

  // Sign out
  await supabase.auth.signOut();
}

// Example 5: Complete Workflow
export async function completeWorkflow(supabase) {
  const token = await getToken(supabase);

  // Step 1: Evaluate an answer
  const evalResponse = await axios.post(
    `${API_URL}/api/evaluate`,
    {
      question: "Explain the fundamental rights in the Indian Constitution",
      answer: "The Indian Constitution guarantees several fundamental rights to all citizens, including..."
    },
    { headers: { Authorization: `Bearer ${token}` } }
  );

  console.log('Evaluation:', evalResponse.data.evaluation);

  // Step 2: Get all evaluations
  const historyResponse = await axios.get(
    `${API_URL}/api/history?limit=5`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  console.log(`Total evaluations: ${historyResponse.data.count}`);
  historyResponse.data.evaluations.forEach(item => {
    console.log(`- ${item.question} (Score: ${item.evaluation_result.overall_score})`);
  });
}
