from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from motor.motor_asyncio import AsyncIOMotorClient
from google import genai 
import json
from bson import ObjectId
import jwt
from datetime import datetime, timedelta, timezone
import random
import os
from dotenv import load_dotenv

# Load the environment variables from the .env file
load_dotenv()

app = FastAPI()

# Configure CORS for Vite
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB Connection Setup
MONGO_URL = "mongodb://localhost:27017"
client = AsyncIOMotorClient(MONGO_URL)
db = client.assignpro_db
users_collection = db.get_collection("users")
assignments_collection = db.get_collection("assignments")
bids_collection = db.get_collection("bids")

# --- JWT Security Configuration ---
# In a real app, this goes in a .env file!
SECRET_KEY = "your-super-secret-development-key-change-this-later" 
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

def create_access_token(data: dict):
    to_encode = data.copy()
    # Set the token to expire in 1 hour
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    
    # Cryptographically sign the token using your secret key
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

# Data structures expected from the frontend
class UserAuth(BaseModel):
    email: str
    password: str

class Assignment(BaseModel):
    title: str
    description: str
    budget: float
    category: str
    difficulty: str
    # We will add 'posted_by' later when we fully link the authentication!

class Bid(BaseModel):
    bidder_email: str  # We use email since we haven't wired up JWT yet
    proposed_price: float
    delivery_days: int
    cover_letter: str

@app.post("/register", status_code=status.HTTP_201_CREATED)
async def register(user: UserAuth):
    # 1. Check if the user already exists
    existing_user = await users_collection.find_one({"email": user.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # 2. Save the new user to MongoDB
    # Note: In a production app, never save plain text passwords. Always hash them!
    user_dict = {"email": user.email, "password": user.password}
    await users_collection.insert_one(user_dict)
    
    return {"status": "success", "message": "Account created successfully!"}

@app.post("/login")
async def login(user: UserAuth):
    # 1. Look up the user in MongoDB
    db_user = await users_collection.find_one({"email": user.email})
    
    # 2. Verify identity (assuming plaintext passwords for this stage of the project)
    if not db_user or db_user["password"] != user.password:
        raise HTTPException(status_code=401, detail="Invalid email or password")
        
    # 3. Generate a Random Username (if they don't have one)
    # We mix fun tech prefixes with suffixes, including your custom spec!
    prefixes = ["Cyber", "Quantum", "Data", "Crypto", "Neural"]
    suffixes = ["Ninja", "Wizard", "Guru", "Spec", "Pilot"]
    
    generated_name = f"{random.choice(prefixes)}{random.choice(suffixes)}{random.randint(10,99)}"
    
    # Check the database first, default to the generated name
    username = db_user.get("username", generated_name) 
    
    token_data = {
        "sub": user.email,       
        "username": username     
    }
    
    # 4. Mint the token
    access_token = create_access_token(data=token_data)
    
    # 5. Send it to the frontend
    return {
        "access_token": access_token, 
        "token_type": "bearer",
        "username": username,
        "message": "Login successful!"
    }

@app.post("/assignments", status_code=status.HTTP_201_CREATED)
async def create_assignment(assignment: Assignment):
    # Convert the Pydantic model to a dictionary for MongoDB
    assignment_dict = assignment.model_dump() 
    
    # Insert it into the new collection
    result = await assignments_collection.insert_one(assignment_dict)
    
    return {
        "status": "success", 
        "message": "Assignment posted successfully!", 
        "id": str(result.inserted_id)
    }

@app.get("/assignments")
async def get_assignments():
    # Ask MongoDB for all documents in the assignments collection
    cursor = assignments_collection.find({})
    
    assignments = []
    async for document in cursor:
        # Convert the MongoDB ObjectId to a standard string
        document["id"] = str(document["_id"])
        del document["_id"] # Remove the original un-serializable ID
        
        assignments.append(document)
        
    return assignments


# Configure the AI Agent
client = genai.Client(api_key = os.getenv("GCP_API_KEY"))

class AIAnalysisRequest(BaseModel):
    description: str

@app.post("/analyze-assignment")
async def analyze_assignment(req: AIAnalysisRequest):
    if not req.description or len(req.description) < 10:
        raise HTTPException(status_code=400, detail="Description too short to analyze.")

    prompt = f"""
    You are an expert marketplace pricing agent for an assignment help platform.
    Analyze the following student assignment description: "{req.description}"
    
    Respond STRICTLY with a valid JSON object containing exactly these three keys:
    - "category": (string, a broad academic subject like "Computer Science", "Mathematics", "Business", "Literature", etc.)
    - "difficulty": (string, strictly choose one: "Easy", "Medium", or "Hard")
    - "suggested_budget": (integer, a fair dollar amount between 10 and 200 based on complexity)
    
    Do not include any markdown formatting, backticks, or extra text. Return ONLY the raw JSON.
    """
    
    try:
        # 3. NEW GENERATION SYNTAX
        response = client.models.generate_content(
            model='gemini-2.5-flash', 
            contents=prompt
        )
        
        raw_text = response.text.strip()
        cleaned_text = raw_text.removeprefix("```json").removeprefix("```").removesuffix("```").strip()
        ai_data = json.loads(cleaned_text)
        
        return {"status": "success", "data": ai_data}
        
    except Exception as e:
        print(f"AI Parsing Error: {e}") 
        raise HTTPException(status_code=500, detail=f"ERROR: {str(e)}")
    

@app.get("/assignments/{assignment_id}")
async def get_assignment(assignment_id: str):
    try:
        # We must convert the string ID to a MongoDB ObjectId
        document = await assignments_collection.find_one({"_id": ObjectId(assignment_id)})
        if not document:
            raise HTTPException(status_code=404, detail="Assignment not found")
        
        document["id"] = str(document["_id"])
        del document["_id"]
        return document
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid Assignment ID")

@app.post("/assignments/{assignment_id}/bids")
async def submit_bid(assignment_id: str, bid: Bid):
    bid_dict = bid.model_dump()
    bid_dict["assignment_id"] = assignment_id # Link the bid to the specific assignment
    
    result = await bids_collection.insert_one(bid_dict)
    return {"status": "success", "message": "Bid submitted successfully!"}

@app.get("/assignments/{assignment_id}/bids")
async def get_bids(assignment_id: str):
    cursor = bids_collection.find({"assignment_id": assignment_id})
    bids = []
    async for document in cursor:
        document["id"] = str(document["_id"])
        del document["_id"]
        bids.append(document)
        
    # Return bids sorted by lowest price (optional, but a nice touch!)
    bids.sort(key=lambda x: x["proposed_price"])
    return bids