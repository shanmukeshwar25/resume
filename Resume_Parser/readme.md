# AI-Powered Employee Form Autofill


## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React (Vite), Axios               |
| Backend   | FastAPI, Python                   |
| AI Model  | Groq API — `llama-3.3-70b-versatile` |
| PDF Parse | pdfplumber                        |

---

## Project Structure

```
resume-parser/
├── backend/
│   ├── main.py           # FastAPI server
│   └── requirements.txt  # Python dependencies
├── frontend/
│   └── src/
│       └── components/
│           └── ResumeParser.jsx
└── README.md
```

---

## Setup

### 1. Backend Setup

```bash
cd backend
pip install -r requirements.txt
```

**`requirements.txt`**
```
fastapi
uvicorn
pdfplumber
groq
python-multipart
```

Open `main.py` and add your Groq API key:

```python
client = Groq(api_key="your_groq_api_key_here")
```

Start the backend server:

```bash
uvicorn main:app --reload
```

The API will be running at `http://localhost:8000`

---

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will be running at `http://localhost:5173`

---

## API Reference

### `POST /upload`

Accepts a PDF file and returns extracted employee data.

**Request**
```
Content-Type: multipart/form-data
Body: file (PDF)
```

**Response**
```json
{
  "fName": "John",
  "lName": "Doe",
  "pEmail": "john.doe@gmail.com",
  "phoneNumber": "+1-512-555-0199",
  "dob": "1990-03-15",
  "address": {
    "street": "123 Elm Street",
    "city": "Austin",
    "state": "Texas",
    "zip": "78701",
    "country": "United States"
  },
  "skills": ["Python", "React", "Docker", "FastAPI"]
}
```

**Error Response**
```json
{
  "error": "Failed to process resume",
  "details": "..."
}
```

---
