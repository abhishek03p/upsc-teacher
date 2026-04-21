const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const evaluateAnswer = async (question, answer, token) => {
  const response = await fetch(`${API_URL}/api/evaluate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ question, answer }),
  });

  if (!response.ok) {
    throw new Error('Evaluation failed');
  }

  return response.json();
};

export const uploadImage = async (file, token) => {
  const formData = new FormData();
  formData.append('image', file);

  const response = await fetch(`${API_URL}/api/upload`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Image upload failed');
  }

  return response.json();
};

export const getHistory = async (token) => {
  const response = await fetch(`${API_URL}/api/history`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch history');
  }

  return response.json();
};
