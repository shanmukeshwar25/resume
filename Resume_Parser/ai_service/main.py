from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import pdfplumber
from groq import Groq
import os
import json
import re
from datetime import datetime

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = Groq(api_key="YOUR_GROQ_API_KEY")


def extract_text(file_path: str) -> str:
    text = ""
    with pdfplumber.open(file_path) as pdf:
        for page in pdf.pages:
            text += page.extract_text() or ""
    return text


def clean_json(raw: str) -> dict:
    match = re.search(r"\{.*\}", raw, re.DOTALL)
    if not match:
        return {}
    try:
        return json.loads(match.group())
    except:
        return {}


def normalize_dob(dob_str: str) -> str:
    if not dob_str:
        return ""
    formats = [
        "%d/%m/%Y", "%m/%d/%Y", "%d-%m-%Y",
        "%B %d, %Y", "%d %B %Y", "%Y-%m-%d",
        "%b %d, %Y", "%d %b %Y"
    ]
    for fmt in formats:
        try:
            return datetime.strptime(dob_str.strip(), fmt).strftime("%Y-%m-%d")
        except ValueError:
            continue
    return ""


@app.post("/upload")
async def upload_resume(file: UploadFile = File(...)):
    try:
        file_path = "temp.pdf"
        content = await file.read()
        with open(file_path, "wb") as f:
            f.write(content)

        text = extract_text(file_path)

        prompt = f"""
Return ONLY a raw JSON object. No markdown, no code blocks, no explanation.

{{
  "fName": "",
  "lName": "",
  "pEmail": "",
  "phoneNumber": "",
  "dob": "",
  "address": {{
    "street": "",
    "city": "",
    "state": "",
    "zip": "",
    "country": ""
  }},
  "skills": []
}}

Rules:
- Extract only factual data from the resume
- Missing values must be empty string "" or empty array []
- dob must be in YYYY-MM-DD format only
- phoneNumber should include country code if present
- skills must be a flat array of strings e.g. ["Python", "React", "Docker"]
- Extract all technical and soft skills mentioned anywhere in the resume
- Do not add, rename, or nest extra fields
- Return nothing except the JSON object

Resume:
{text}
"""

        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0,
        )
        raw = response.choices[0].message.content
        parsed = clean_json(raw)

        result = {
            "fName": parsed.get("fName", ""),
            "lName": parsed.get("lName", ""),
            "pEmail": parsed.get("pEmail", ""),
            "phoneNumber": parsed.get("phoneNumber", ""),
            "dob": normalize_dob(parsed.get("dob", "")),
            "address": {
                "street": parsed.get("address", {}).get("street", ""),
                "city": parsed.get("address", {}).get("city", ""),
                "state": parsed.get("address", {}).get("state", ""),
                "zip": parsed.get("address", {}).get("zip", ""),
                "country": parsed.get("address", {}).get("country", "")
            },
            "skills": parsed.get("skills", []) if isinstance(parsed.get("skills"), list) else []
        }

        if os.path.exists(file_path):
            os.remove(file_path)

        return result

    except Exception as e:
        return {
            "error": "Failed to process resume",
            "details": str(e)
        }