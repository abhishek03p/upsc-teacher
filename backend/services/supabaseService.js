const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

const saveEvaluation = async (evaluationData) => {
  return await supabase
    .from('answers')
    .insert([evaluationData])
    .select();
};

const getUserHistory = async (userId, limit = 10) => {
  return await supabase
    .from('answers')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);
};

const getEvaluationById = async (evaluationId) => {
  return await supabase
    .from('answers')
    .select('*')
    .eq('id', evaluationId)
    .single();
};

const uploadImageFile = async (userId, fileBuffer, fileName) => {
  // Upload to Supabase Storage
  const filePath = `${userId}/${Date.now()}_${fileName}`;
  
  const { data, error } = await supabase.storage
    .from('answer-images')
    .upload(filePath, fileBuffer);

  if (error) {
    throw new Error(`Image upload failed: ${error.message}`);
  }

  // Get public URL
  const { data: urlData } = supabase.storage
    .from('answer-images')
    .getPublicUrl(filePath);

  return urlData.publicUrl;
};

module.exports = {
  saveEvaluation,
  getUserHistory,
  getEvaluationById,
  uploadImageFile
};
