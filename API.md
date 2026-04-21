# API Documentation

## Base URL
```
Development: http://localhost:5000
Production: https://your-api-domain.com
```

## Authentication
All requests (except health check) require:
```
Header: Authorization: Bearer {access_token}
```

Get token from Supabase:
```javascript
const { data: { session } } = await supabase.auth.getSession();
const token = session.access_token;
```

---

## Endpoints

### 1. Health Check
Check if the server is running.

**Endpoint**: `GET /api/health`

**Authentication**: No

**Response**:
```json
{
  "status": "Server is running"
}
```

---

### 2. Evaluate Answer
Evaluate a UPSC answer and get AI-powered feedback.

**Endpoint**: `POST /api/evaluate`

**Authentication**: Yes (Bearer token)

**Request Body**:
```json
{
  "question": "Explain the separation of powers in the Indian Constitution",
  "answer": "The separation of powers is a fundamental principle that divides the government into three branches: legislative, executive, and judicial..."
}
```

**Response** (200 OK):
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "evaluation": {
    "relevance": 85,
    "coverage": 78,
    "structure": 82,
    "examples": 75,
    "overall_score": 80,
    "feedback": "Good attempt. Your answer demonstrates a solid understanding of the topic. Consider adding more specific examples from judicial precedents to strengthen your response."
  }
}
```

**Error Responses**:
- `400 Bad Request`: Missing question or answer field
- `401 Unauthorized`: Invalid or missing token
- `500 Internal Server Error`: Server error during evaluation

**Example Request**:
```bash
curl -X POST http://localhost:5000/api/evaluate \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "question": "What is the doctrine of locus standi?",
    "answer": "Locus standi is a legal concept that refers to the right of a person to bring an action in court..."
  }'
```

---

### 3. Upload Image & Extract Text
Upload a handwritten answer image and extract text using OCR.

**Endpoint**: `POST /api/upload`

**Authentication**: Yes (Bearer token)

**Request Body**: Form data with file
```
- Content-Type: multipart/form-data
- Field name: image
- Accepted formats: PNG, JPG, GIF, WebP
- Max size: 10MB
```

**Response** (200 OK):
```json
{
  "fileName": "answer_1.jpg",
  "extractedText": "The Constitution of India is the supreme law of the land. It was adopted on November 26, 1949, and came into effect on January 26, 1950..."
}
```

**Error Responses**:
- `400 Bad Request`: No image file provided or invalid format
- `401 Unauthorized`: Invalid or missing token
- `500 Internal Server Error`: OCR processing failed

**Example Request**:
```bash
curl -X POST http://localhost:5000/api/upload \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "image=@/path/to/answer.jpg"
```

**JavaScript Example**:
```javascript
const formData = new FormData();
formData.append('image', imageFile);

const response = await fetch('http://localhost:5000/api/upload', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`
  },
  body: formData
});

const data = await response.json();
console.log(data.extractedText);
```

---

### 4. Get Evaluation History
Fetch all past evaluations for the authenticated user.

**Endpoint**: `GET /api/history`

**Authentication**: Yes (Bearer token)

**Query Parameters**:
- `limit` (optional): Number of records to fetch (default: 10, max: 100)

**Response** (200 OK):
```json
{
  "count": 3,
  "evaluations": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "user_id": "user-uuid",
      "question": "Explain the Indian Constitution's Preamble",
      "answer": "The Preamble outlines the objectives...",
      "evaluation_result": {
        "relevance": 85,
        "coverage": 78,
        "structure": 82,
        "examples": 75,
        "overall_score": 80,
        "feedback": "..."
      },
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    },
    {
      "id": "660e8400-e29b-41d4-a716-446655440001",
      "user_id": "user-uuid",
      "question": "Discuss judicial review in India",
      "answer": "Judicial review is the power of the court...",
      "evaluation_result": {
        "relevance": 88,
        "coverage": 85,
        "structure": 90,
        "examples": 82,
        "overall_score": 86,
        "feedback": "..."
      },
      "created_at": "2024-01-14T15:45:00Z",
      "updated_at": "2024-01-14T15:45:00Z"
    }
  ]
}
```

**Error Responses**:
- `401 Unauthorized`: Invalid or missing token
- `500 Internal Server Error`: Database error

**Example Request**:
```bash
curl -X GET "http://localhost:5000/api/history?limit=5" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Response Structure

### Success Response (2xx)
```json
{
  "id": "...",
  "evaluation": {...},
  "evaluations": [...],
  "count": 0
}
```

### Error Response (4xx, 5xx)
```json
{
  "error": "Error message",
  "message": "Detailed error message (optional)"
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing/invalid token |
| 404 | Not Found - Resource not found |
| 500 | Server Error - Internal server error |

---

## Rate Limiting

Currently no rate limiting. Consider implementing for production:
- 100 requests per minute per user
- 10 requests per minute for image uploads (due to OCR processing)

---

## CORS

The backend is configured to accept requests from:
```
http://localhost:3000 (development)
```

Update `FRONTEND_URL` in `.env` for production domains.

---

## Evaluation Metrics Explanation

### Relevance (0-100)
How directly the answer addresses the question.
- 90-100: Directly addresses all aspects of the question
- 70-89: Addresses main points with minor omissions
- 50-69: Addresses some key points but lacks focus
- Below 50: Largely off-topic or irrelevant

### Coverage (0-100)
Comprehensiveness of the answer.
- 90-100: Covers all important aspects thoroughly
- 70-89: Covers major aspects with good depth
- 50-69: Covers basic points but lacks depth
- Below 50: Incomplete or superficial coverage

### Structure (0-100)
How well-organized and logically presented the answer is.
- 90-100: Excellent organization with clear flow
- 70-89: Good structure with minor issues
- 50-69: Acceptable structure but could be clearer
- Below 50: Disorganized or difficult to follow

### Examples (0-100)
Quality and relevance of examples and case studies.
- 90-100: Multiple relevant, well-explained examples
- 70-89: Good examples with proper context
- 50-69: Adequate examples but could be better
- Below 50: Few or weak examples

### Overall Score
Average of all four metrics.
```
overall_score = (relevance + coverage + structure + examples) / 4
```

---

## Development Notes

### Adding New Endpoints

1. Create route in `backend/routes/`
2. Create controller in `backend/controllers/`
3. Add service logic in `backend/services/` if needed
4. Include authentication middleware: `verifyAuth`
5. Document in this file

### Error Handling

All errors are caught and returned in standard format:
```javascript
try {
  // endpoint logic
} catch (error) {
  res.status(500).json({ 
    error: 'Operation failed',
    message: error.message 
  });
}
```

### Logging

Server logs all requests with timestamps. Enable debug mode:
```bash
DEBUG=* npm run dev
```

---

## See Also

- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Detailed setup instructions
- [EXAMPLES.md](EXAMPLES.md) - Code examples and usage patterns
- [SCRIPTS.md](SCRIPTS.md) - Available npm scripts
