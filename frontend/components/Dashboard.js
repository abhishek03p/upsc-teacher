'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Dashboard({ session, supabase }) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [extractedText, setExtractedText] = useState('');
  const [loading, setLoading] = useState(false);
  const [evaluation, setEvaluation] = useState(null);
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('evaluate');
  const [error, setError] = useState('');

  useEffect(() => {
    if (activeTab === 'history') {
      fetchHistory();
    }
  }, [activeTab]);

  const getAuthToken = async () => {
    const { data, error } = await supabase.auth.getSession();
    if (error || !data.session) {
      throw new Error('No active session');
    }
    return data.session.access_token;
  };

  const handleEvaluate = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!question.trim() || !answer.trim()) {
      setError('Please fill in both question and answer fields');
      return;
    }

    setLoading(true);
    try {
      const token = await getAuthToken();
      
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/evaluate`,
        { question, answer },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setEvaluation(response.data.evaluation);
      setQuestion('');
      setAnswer('');
      setError('');
    } catch (err) {
      setError(err.response?.data?.error || 'Evaluation failed. Please try again.');
      console.error('Evaluation error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e) => {
    e.preventDefault();
    setError('');

    if (!imageFile) {
      setError('Please select an image file');
      return;
    }

    setLoading(true);
    try {
      const token = await getAuthToken();
      const formData = new FormData();
      formData.append('image', imageFile);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/upload`,
        formData,
        { 
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      setExtractedText(response.data.extractedText);
      setAnswer(response.data.extractedText);
      setImageFile(null);
      setError('');
    } catch (err) {
      setError(err.response?.data?.error || 'Image upload failed. Please try again.');
      console.error('Upload error:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchHistory = async () => {
    try {
      const token = await getAuthToken();
      
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/history`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setHistory(response.data.evaluations);
    } catch (err) {
      console.error('History fetch error:', err);
      setError('Failed to fetch history');
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">UPSC Answer Evaluator</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">{session?.user?.email}</span>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b">
          <button
            onClick={() => setActiveTab('evaluate')}
            className={`px-4 py-2 font-semibold ${
              activeTab === 'evaluate'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Evaluate Answer
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 font-semibold ${
              activeTab === 'history'
                ? 'border-b-2 border-blue-600 text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            History
          </button>
        </div>

        {/* Evaluate Tab */}
        {activeTab === 'evaluate' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Input Section */}
            <div className="lg:col-span-2">
              <form onSubmit={handleEvaluate} className="bg-white rounded-lg shadow-md p-6 space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Question
                  </label>
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Enter the UPSC question..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Answer
                  </label>
                  <textarea
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Write your answer here... or upload an image below"
                    rows="6"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {loading ? 'Evaluating...' : 'Evaluate Answer'}
                </button>
              </form>

              {/* Image Upload Section */}
              <form onSubmit={handleImageUpload} className="bg-white rounded-lg shadow-md p-6 mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Handwritten Answer</h3>
                
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                    className="hidden"
                    id="imageInput"
                  />
                  <label htmlFor="imageInput" className="cursor-pointer">
                    <div className="text-gray-600 mb-2">
                      📸 Click to upload or drag and drop
                    </div>
                    <p className="text-sm text-gray-500">
                      {imageFile ? imageFile.name : 'PNG, JPG, GIF up to 10MB'}
                    </p>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={!imageFile || loading}
                  className="w-full mt-4 bg-green-600 text-white font-semibold py-3 rounded-lg hover:bg-green-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {loading ? 'Extracting Text...' : 'Extract Text from Image'}
                </button>
              </form>
            </div>

            {/* Results Section */}
            {evaluation && (
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Evaluation Results</h2>
                  
                  <div className="space-y-4">
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600">Overall Score</p>
                      <p className="text-3xl font-bold text-blue-600">{evaluation.overall_score}/100</p>
                    </div>

                    <div className="space-y-3">
                      <MetricCard label="Relevance" score={evaluation.relevance} />
                      <MetricCard label="Coverage" score={evaluation.coverage} />
                      <MetricCard label="Structure" score={evaluation.structure} />
                      <MetricCard label="Examples" score={evaluation.examples} />
                    </div>

                    <div className="mt-6 pt-6 border-t">
                      <p className="text-sm font-semibold text-gray-900 mb-2">Feedback</p>
                      <p className="text-sm text-gray-700">{evaluation.feedback}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            {history.length === 0 ? (
              <p className="text-center text-gray-600 py-8">No evaluations yet. Start by evaluating an answer!</p>
            ) : (
              <div className="space-y-4">
                {history.map((item) => (
                  <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-gray-900">{item.question}</h3>
                      <span className="text-lg font-bold text-blue-600">
                        {item.evaluation_result.overall_score}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{item.answer.substring(0, 100)}...</p>
                    <p className="text-xs text-gray-500">
                      {new Date(item.created_at).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function MetricCard({ label, score }) {
  const percentage = (score / 100) * 100;
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-sm font-bold text-gray-900">{score}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-600 h-2 rounded-full transition-all"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
