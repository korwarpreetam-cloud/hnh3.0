"""
Hear n Heal — Advanced Personalized FastAPI Backend
Provides auth, deep tracking, personalization, favorites and dashboard APIs.
"""

import os
import hashlib
import secrets
from datetime import datetime, timedelta, date
from typing import List, Optional, Dict

from fastapi import FastAPI, HTTPException, Depends, status, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from sqlalchemy import create_engine, Column, Integer, String, DateTime, func, desc, Boolean, Float
from sqlalchemy.orm import declarative_base, sessionmaker, Session

from jose import JWTError, jwt

# ─── Configuration ────────────────────────────────────────────────────────────
DATABASE_URL = "sqlite:///./hnh_users.db"
SECRET_KEY = os.getenv("HNH_SECRET_KEY", "hear-n-heal-super-secret-key-change-in-production-2024")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 7  # 7 days

# ─── Database Setup ──────────────────────────────────────────────────────────
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# ─── SQLAlchemy Models ────────────────────────────────────────────────────────
class UserModel(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    avatar_url = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class UserModuleHistoryModel(Base):
    __tablename__ = "user_module_history"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, index=True)
    module_title = Column(String)
    category = Column(String)
    duration_minutes = Column(Float, default=0.0)
    progress_percent = Column(Float, default=0.0)
    mood_before = Column(String, nullable=True)
    mood_after = Column(String, nullable=True)
    status = Column(String, default="started") # started, completed
    created_at = Column(DateTime, default=datetime.utcnow)
    completed_at = Column(DateTime, nullable=True)

class FavoriteModel(Base):
    __tablename__ = "favorites"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, index=True)
    module_title = Column(String)
    category = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)

class MoodLogModel(Base):
    __tablename__ = "mood_logs"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, index=True)
    mood = Column(String)
    note = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)

class BookingModel(Base):
    __tablename__ = "bookings"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, index=True)
    session_type = Column(String)
    booking_date = Column(DateTime)
    status = Column(String, default="pending")
    created_at = Column(DateTime, default=datetime.utcnow)

class UserPreferenceModel(Base):
    __tablename__ = "user_preferences"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, unique=True, index=True)
    primary_goal = Column(String, nullable=True)
    preferred_category = Column(String, nullable=True)

class GuestUsageModel(Base):
    __tablename__ = "guest_usage"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    guest_token = Column(String, index=True)
    credits_used = Column(Integer, default=0)
    minutes_used = Column(Float, default=0.0)
    created_at = Column(DateTime, default=datetime.utcnow)
    last_active = Column(DateTime, default=datetime.utcnow)

class PlaylistModel(Base):
    __tablename__ = "playlists"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, index=True)
    name = Column(String, nullable=False)
    description = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class SongModel(Base):
    __tablename__ = "songs"
    id = Column(Integer, primary_key=True, index=True) # Let's use frontend ID or autoincrement
    title = Column(String, nullable=False)
    artist = Column(String, nullable=True)
    image_url = Column(String, nullable=True)
    audio_url = Column(String, nullable=True)
    duration = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class PlaylistSongModel(Base):
    __tablename__ = "playlist_songs"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    playlist_id = Column(Integer, index=True)
    song_id = Column(Integer, index=True)
    added_at = Column(DateTime, default=datetime.utcnow)

Base.metadata.create_all(bind=engine)

# ─── Pydantic Schemas ─────────────────────────────────────────────────────────

class RegisterRequest(BaseModel):
    name: str
    email: EmailStr
    password: str

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    created_at: Optional[str] = None
    
    class Config:
        from_attributes = True

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

class PlaylistCreate(BaseModel):
    name: str
    description: Optional[str] = None

class PlaylistUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None

class SongBase(BaseModel):
    id: Optional[int] = None
    title: str
    artist: Optional[str] = None
    image_url: Optional[str] = None
    audio_url: Optional[str] = None
    duration: Optional[str] = None

class AddSongRequest(BaseModel):
    song: SongBase

class StartHistoryRequest(BaseModel):
    title: str
    category: str
    mood_before: Optional[str] = None

class CompleteHistoryRequest(BaseModel):
    history_id: int
    duration_minutes: float
    progress_percent: float
    mood_after: Optional[str] = None

class FavoriteRequest(BaseModel):
    title: str
    category: str
    is_favorite: bool

class TrackMoodRequest(BaseModel):
    mood: str
    note: str

class GuestPlayRequest(BaseModel):
    guest_token: str
    duration_predicted: float

class ProfileUpdateRequest(BaseModel):
    name: str
    avatar_url: Optional[str] = None
    wellness_goals: Optional[str] = None

# ─── Config for Guests ────────────────────────────────────────────────────────
MAX_GUEST_CREDITS = 3
MAX_GUEST_MINUTES = 15.0

# ─── Auth Helpers ─────────────────────────────────────────────────────────────

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def hash_password(password: str) -> str:
    salt = secrets.token_hex(16)
    pw_hash = hashlib.sha256((salt + password).encode()).hexdigest()
    return f"{salt}${pw_hash}"

def verify_password(plain: str, hashed: str) -> bool:
    try:
        salt, pw_hash = hashed.split('$', 1)
        return hashlib.sha256((salt + plain).encode()).hexdigest() == pw_hash
    except:
        return False

def create_access_token(data: dict, expires_delta: timedelta = None) -> str:
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def get_current_user_from_header(authorization: str = Header(None), db: Session = Depends(get_db)) -> UserModel:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing token")
    token = authorization.split(" ")[1]
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id = payload.get("sub")
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")
    user = db.query(UserModel).filter(UserModel.id == int(user_id)).first()
    if not user:
         raise HTTPException(status_code=404, detail="User not found")
    return user

# ─── FastAPI App ──────────────────────────────────────────────────────────────

app = FastAPI(title="Hear n Heal Advanced API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── API: Auth ───────────────────────────────────────────────────────────────

@app.post("/api/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
def register(req: RegisterRequest, db: Session = Depends(get_db)):
    if db.query(UserModel).filter(UserModel.email == req.email.lower()).first():
        raise HTTPException(status_code=409, detail="Email already exists")
    user = UserModel(name=req.name.strip(), email=req.email.lower().strip(), hashed_password=hash_password(req.password))
    db.add(user)
    db.commit()
    db.refresh(user)
    token = create_access_token({"sub": str(user.id), "email": user.email})
    return TokenResponse(access_token=token, user=UserResponse(id=user.id, name=user.name, email=user.email, created_at=str(user.created_at)))

@app.post("/api/login", response_model=TokenResponse)
def login(req: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(UserModel).filter(UserModel.email == req.email.lower()).first()
    if not user or not verify_password(req.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_access_token({"sub": str(user.id), "email": user.email})
    return TokenResponse(access_token=token, user=UserResponse(id=user.id, name=user.name, email=user.email, created_at=str(user.created_at)))

@app.get("/api/me", response_model=UserResponse)
def get_me(user: UserModel = Depends(get_current_user_from_header)):
    return UserResponse(id=user.id, name=user.name, email=user.email, created_at=str(user.created_at))

@app.put("/api/profile")
def update_profile(req: ProfileUpdateRequest, user: UserModel = Depends(get_current_user_from_header), db: Session = Depends(get_db)):
    user.name = req.name
    if req.avatar_url is not None:
        user.avatar_url = req.avatar_url
    
    prefs = db.query(UserPreferenceModel).filter(UserPreferenceModel.user_id == user.id).first()
    if not prefs:
        prefs = UserPreferenceModel(user_id=user.id)
        db.add(prefs)
    if req.wellness_goals is not None:
        prefs.primary_goal = req.wellness_goals
        
    db.commit()
    return {"status": "success"}

# ─── API: Tracking & History ──────────────────────────────────────────────────

@app.post("/api/guest/check-access")
def check_guest_access(req: GuestPlayRequest, db: Session = Depends(get_db)):
    guest = db.query(GuestUsageModel).filter(GuestUsageModel.guest_token == req.guest_token).first()
    if not guest:
        guest = GuestUsageModel(guest_token=req.guest_token)
        db.add(guest)
        db.commit()
        db.refresh(guest)
        
    if guest.credits_used >= MAX_GUEST_CREDITS:
        raise HTTPException(status_code=403, detail="GUEST_LIMIT_REACHED")
    if guest.minutes_used >= MAX_GUEST_MINUTES:
        raise HTTPException(status_code=403, detail="GUEST_TIME_REACHED")
        
    guest.credits_used += 1
    guest.minutes_used += req.duration_predicted
    guest.last_active = datetime.utcnow()
    db.commit()
    
    return {
        "status": "approved",
        "credits_remaining": MAX_GUEST_CREDITS - guest.credits_used,
        "minutes_remaining": MAX_GUEST_MINUTES - guest.minutes_used
    }

@app.post("/api/history/start")
def start_history(req: StartHistoryRequest, user: UserModel = Depends(get_current_user_from_header), db: Session = Depends(get_db)):
    history = UserModuleHistoryModel(
        user_id=user.id, 
        module_title=req.title, 
        category=req.category,
        mood_before=req.mood_before,
        status="started"
    )
    db.add(history)
    db.commit()
    db.refresh(history)
    return {"status": "started", "history_id": history.id}

@app.post("/api/history/complete")
def complete_history(req: CompleteHistoryRequest, user: UserModel = Depends(get_current_user_from_header), db: Session = Depends(get_db)):
    history = db.query(UserModuleHistoryModel).filter(UserModuleHistoryModel.id == req.history_id, UserModuleHistoryModel.user_id == user.id).first()
    if not history:
        raise HTTPException(status_code=404, detail="History not found")
    
    history.status = "completed"
    history.duration_minutes = req.duration_minutes
    history.progress_percent = req.progress_percent
    history.mood_after = req.mood_after
    history.completed_at = datetime.utcnow()
    db.commit()
    return {"status": "completed"}

@app.post("/api/history/favorite")
def toggle_favorite(req: FavoriteRequest, user: UserModel = Depends(get_current_user_from_header), db: Session = Depends(get_db)):
    existing = db.query(FavoriteModel).filter(FavoriteModel.user_id == user.id, FavoriteModel.module_title == req.title).first()
    if req.is_favorite and not existing:
        fav = FavoriteModel(user_id=user.id, module_title=req.title, category=req.category)
        db.add(fav)
    elif not req.is_favorite and existing:
        db.delete(existing)
    db.commit()
    return {"status": "success"}

@app.post("/api/history/mood")
def track_mood(req: TrackMoodRequest, user: UserModel = Depends(get_current_user_from_header), db: Session = Depends(get_db)):
    mood = MoodLogModel(user_id=user.id, mood=req.mood, note=req.note)
    db.add(mood)
    db.commit()
    return {"status": "success"}

@app.get("/api/dashboard/summary")
def get_dashboard_summary(user: UserModel = Depends(get_current_user_from_header), db: Session = Depends(get_db)):
    total_sessions = db.query(func.count(UserModuleHistoryModel.id)).filter(UserModuleHistoryModel.user_id == user.id, UserModuleHistoryModel.status == "completed").scalar() or 0
    total_mins = db.query(func.sum(UserModuleHistoryModel.duration_minutes)).filter(UserModuleHistoryModel.user_id == user.id, UserModuleHistoryModel.status == "completed").scalar() or 0
    latest_mood = db.query(MoodLogModel).filter(MoodLogModel.user_id == user.id).order_by(desc(MoodLogModel.created_at)).first()
    
    # Calculate streak
    activities = db.query(UserModuleHistoryModel.created_at).filter(UserModuleHistoryModel.user_id == user.id).order_by(desc(UserModuleHistoryModel.created_at)).all()
    streak = 0
    if activities:
        current_date = datetime.utcnow().date()
        unique_dates = sorted(list(set([a[0].date() for a in activities])), reverse=True)
        for act_date in unique_dates:
            if current_date - act_date <= timedelta(days=1):
                streak += 1
                current_date = act_date
            else:
                break

    return {
        "sessionsCompleted": total_sessions,
        "minutesHealed": int(total_mins),
        "streak": streak,
        "moodToday": latest_mood.mood if latest_mood else "Not logged",
        "wellnessScore": min(100, 50 + total_sessions * 2)
    }

@app.get("/api/dashboard/weekly-activity")
def get_dashboard_activity(user: UserModel = Depends(get_current_user_from_header), db: Session = Depends(get_db)):
    today = datetime.utcnow().date()
    counts = []
    for i in range(6, -1, -1):
        day = today - timedelta(days=i)
        count = db.query(func.count(UserModuleHistoryModel.id)).filter(
            UserModuleHistoryModel.user_id == user.id,
            func.date(UserModuleHistoryModel.created_at) == day
        ).scalar() or 0
        counts.append(count)
    return {"weeklyData": counts}

@app.get("/api/dashboard/recent-sessions")
def get_recent_sessions(user: UserModel = Depends(get_current_user_from_header), db: Session = Depends(get_db)):
    recent = db.query(UserModuleHistoryModel).filter(UserModuleHistoryModel.user_id == user.id).order_by(desc(UserModuleHistoryModel.created_at)).limit(5).all()
    results = []
    for r in recent:
        icon = "🎵" if r.category == "Soundscapes" else "✨" if r.category == "Meditation" else "🌬️"
        results.append({
            "title": r.module_title,
            "type": r.category,
            "duration": f"{int(r.duration_minutes)} min" if r.duration_minutes > 0 else "Just started",
            "date": r.created_at.strftime("%b %d"),
            "icon": icon,
            "color": "#86b973"
        })
    return {"sessions": results}

@app.get("/api/dashboard/mood-logs")
def get_mood_logs(user: UserModel = Depends(get_current_user_from_header), db: Session = Depends(get_db)):
    moods = db.query(MoodLogModel).filter(MoodLogModel.user_id == user.id).order_by(desc(MoodLogModel.created_at)).limit(10).all()
    return {"logs": [{"mood": m.mood, "note": m.note, "date": m.created_at.strftime("%b %d, %I:%M %p")} for m in moods]}

@app.get("/api/dashboard/recommendations")
def get_recommendations(user: UserModel = Depends(get_current_user_from_header), db: Session = Depends(get_db)):
    # Personalization Logic
    # 1. Check favorites
    top_fav = db.query(FavoriteModel.category, func.count(FavoriteModel.id)).filter(FavoriteModel.user_id == user.id).group_by(FavoriteModel.category).order_by(desc(func.count(FavoriteModel.id))).first()
    
    # 2. Check recent history dominant category
    top_hist = db.query(UserModuleHistoryModel.category, func.count(UserModuleHistoryModel.id)).filter(UserModuleHistoryModel.user_id == user.id).group_by(UserModuleHistoryModel.category).order_by(desc(func.count(UserModuleHistoryModel.id))).first()
    
    # 3. Check time of day (night time logic)
    hour = datetime.utcnow().hour
    is_night = hour < 5 or hour > 20
    
    suggested_category = "Meditation"
    reason = "Based on general wellness patterns."
    
    if is_night:
        suggested_category = "Deep Sleep"
        reason = "Since it's getting late, prepare for deep rest."
    elif top_fav:
        suggested_category = top_fav[0]
        reason = f"Because you loved other {suggested_category} sessions."
    elif top_hist:
        suggested_category = top_hist[0]
        reason = f"Based on your recent focus on {suggested_category}."
        
    return {
        "insight": f"Personalized for you: {reason}",
        "suggested_category": suggested_category,
        "recommendation_title": f"{suggested_category} Mastery System"
    }

@app.get("/api/dashboard/milestones")
def get_milestones(user: UserModel = Depends(get_current_user_from_header), db: Session = Depends(get_db)):
    total_sessions = db.query(func.count(UserModuleHistoryModel.id)).filter(UserModuleHistoryModel.user_id == user.id, UserModuleHistoryModel.status == "completed").scalar() or 0
    
    milestones = []
    milestones.append({"name": "First Step", "achieved": total_sessions >= 1, "description": "Completed your first session"})
    milestones.append({"name": "Consistency", "achieved": total_sessions >= 5, "description": "Completed 5 sessions"})
    milestones.append({"name": "Dedication", "achieved": total_sessions >= 10, "description": "Completed 10 sessions"})
    
    has_booked = db.query(func.count(BookingModel.id)).filter(BookingModel.user_id == user.id).scalar() or 0
    milestones.append({"name": "Deep Healing", "achieved": has_booked > 0, "description": "Booked a 1-on-1 session"})

    return {"milestones": milestones}

@app.get("/api/dashboard/all")
def get_all_dashboard_data(user: UserModel = Depends(get_current_user_from_header), db: Session = Depends(get_db)):
    """Single endpoint to fetch all dashboard data to significantly improve frontend loading speed."""
    # 1. Summary details
    sessions_completed = db.query(func.count(UserModuleHistoryModel.id)).filter(UserModuleHistoryModel.user_id == user.id, UserModuleHistoryModel.status == "completed").scalar() or 0
    total_minutes = db.query(func.sum(UserModuleHistoryModel.duration_minutes)).filter(UserModuleHistoryModel.user_id == user.id).scalar() or 0
    streak_count = db.query(func.count(UserModuleHistoryModel.id)).filter(UserModuleHistoryModel.user_id == user.id, UserModuleHistoryModel.created_at >= (datetime.utcnow() - timedelta(days=7))).scalar() or 0
    score = min(100, 40 + (sessions_completed * 2) + (streak_count * 5))
    
    latest_mood = db.query(MoodLogModel).filter(MoodLogModel.user_id == user.id).order_by(desc(MoodLogModel.created_at)).first()
    mood_str = latest_mood.mood if latest_mood else "Balanced"
    
    # 2. Activity (last 7 days counts)
    weekly_counts = []
    end_date = datetime.utcnow()
    for i in range(6, -1, -1):
        day = (end_date - timedelta(days=i)).date()
        count = db.query(func.count(UserModuleHistoryModel.id)).filter(
            UserModuleHistoryModel.user_id == user.id,
            func.date(UserModuleHistoryModel.created_at) == day
        ).scalar() or 0
        weekly_counts.append(count)
        
    # 3. Recent Sessions
    recent = db.query(UserModuleHistoryModel).filter(UserModuleHistoryModel.user_id == user.id).order_by(desc(UserModuleHistoryModel.created_at)).limit(5).all()
    recent_formatted = []
    for r in recent:
        icon = "🎵" if r.category == "Soundscapes" else "✨" if r.category == "Meditation" else "🌬️"
        recent_formatted.append({
            "title": r.module_title,
            "type": r.category,
            "duration": f"{int(r.duration_minutes)} min" if r.duration_minutes > 0 else "Just started",
            "date": r.created_at.strftime("%b %d"),
            "icon": icon,
            "color": "#86b973"
        })
        
    # 4. Mood logs
    moods = db.query(MoodLogModel).filter(MoodLogModel.user_id == user.id).order_by(desc(MoodLogModel.created_at)).limit(10).all()
    moods_formatted = [{"mood": m.mood, "note": m.note, "date": m.created_at.strftime("%b %d, %I:%M %p")} for m in moods]
    
    # 5. Milestones
    has_booked = db.query(func.count(BookingModel.id)).filter(BookingModel.user_id == user.id).scalar() or 0
    milestones_formatted = [
        {"name": "First Step", "achieved": sessions_completed >= 1, "description": "Completed your first session"},
        {"name": "Consistency", "achieved": sessions_completed >= 5, "description": "Completed 5 sessions"},
        {"name": "Dedication", "achieved": sessions_completed >= 10, "description": "Completed 10 sessions"},
        {"name": "Deep Healing", "achieved": has_booked > 0, "description": "Booked a 1-on-1 session"}
    ]
    
    return {
        "summary": {
            "sessionsCompleted": sessions_completed,
            "minutesHealed": total_minutes,
            "streak": streak_count,
            "moodToday": mood_str,
            "wellnessScore": score
        },
        "weeklyData": weekly_counts,
        "recentSessions": recent_formatted,
        "moodLogs": moods_formatted,
        "milestones": milestones_formatted
    }

# ─── Playlist & Library APIs ──────────────────────────────────────────────────

@app.post("/api/playlists")
def create_playlist(payload: PlaylistCreate, user: UserModel = Depends(get_current_user_from_header), db: Session = Depends(get_db)):
    db_playlist = PlaylistModel(user_id=user.id, name=payload.name, description=payload.description)
    db.add(db_playlist)
    db.commit()
    db.refresh(db_playlist)
    return {"status": "success", "playlist": db_playlist}

@app.get("/api/playlists")
def get_playlists(user: UserModel = Depends(get_current_user_from_header), db: Session = Depends(get_db)):
    playlists = db.query(PlaylistModel).filter(PlaylistModel.user_id == user.id).all()
    result = []
    for p in playlists:
        song_count = db.query(func.count(PlaylistSongModel.id)).filter(PlaylistSongModel.playlist_id == p.id).scalar()
        result.append({
            "id": p.id,
            "name": p.name,
            "description": p.description,
            "created_at": p.created_at,
            "song_count": song_count
        })
    return {"playlists": result}

@app.get("/api/playlists/{playlist_id}")
def get_playlist_details(playlist_id: int, user: UserModel = Depends(get_current_user_from_header), db: Session = Depends(get_db)):
    playlist = db.query(PlaylistModel).filter(PlaylistModel.id == playlist_id, PlaylistModel.user_id == user.id).first()
    if not playlist:
        raise HTTPException(status_code=404, detail="Playlist not found")
    
    # Get songs
    playlist_songs = db.query(PlaylistSongModel).filter(PlaylistSongModel.playlist_id == playlist.id).all()
    songs = []
    for ps in playlist_songs:
        s = db.query(SongModel).filter(SongModel.id == ps.song_id).first()
        if s:
            songs.append({
                "id": s.id,
                "title": s.title,
                "artist": s.artist,
                "image_url": s.image_url,
                "audio_url": s.audio_url,
                "duration": s.duration,
                "added_at": ps.added_at
            })
    return {
        "id": playlist.id,
        "name": playlist.name,
        "description": playlist.description,
        "created_at": playlist.created_at,
        "songs": songs
    }

@app.post("/api/playlists/{playlist_id}/songs")
def add_song_to_playlist(playlist_id: int, payload: AddSongRequest, user: UserModel = Depends(get_current_user_from_header), db: Session = Depends(get_db)):
    playlist = db.query(PlaylistModel).filter(PlaylistModel.id == playlist_id, PlaylistModel.user_id == user.id).first()
    if not playlist:
        raise HTTPException(status_code=404, detail="Playlist not found")
        
    s_data = payload.song
    # Find or Create Song based on ID or Audio URL
    db_song = None
    if s_data.id:
        db_song = db.query(SongModel).filter(SongModel.id == s_data.id).first()
    if not db_song and s_data.audio_url:
        db_song = db.query(SongModel).filter(SongModel.audio_url == s_data.audio_url).first()
        
    if not db_song:
        db_song = SongModel(
            id=s_data.id if s_data.id else None,
            title=s_data.title,
            artist=s_data.artist,
            image_url=s_data.image_url,
            audio_url=s_data.audio_url,
            duration=s_data.duration
        )
        try:
            db.add(db_song)
            db.commit()
            db.refresh(db_song)
        except Exception:
            db.rollback()
            db_song = db.query(SongModel).filter(SongModel.audio_url == s_data.audio_url).first()
        
    # Check if duplicate in playlist
    exists = db.query(PlaylistSongModel).filter(PlaylistSongModel.playlist_id == playlist.id, PlaylistSongModel.song_id == db_song.id).first()
    if exists:
        return {"status": "success", "message": "Song already in playlist"}
        
    ps = PlaylistSongModel(playlist_id=playlist.id, song_id=db_song.id)
    db.add(ps)
    db.commit()
    return {"status": "success", "message": "Song added to playlist"}

@app.delete("/api/playlists/{playlist_id}/songs/{song_id}")
def remove_song_from_playlist(playlist_id: int, song_id: int, user: UserModel = Depends(get_current_user_from_header), db: Session = Depends(get_db)):
    playlist = db.query(PlaylistModel).filter(PlaylistModel.id == playlist_id, PlaylistModel.user_id == user.id).first()
    if not playlist:
        raise HTTPException(status_code=404, detail="Playlist not found")
        
    ps = db.query(PlaylistSongModel).filter(PlaylistSongModel.playlist_id == playlist.id, PlaylistSongModel.song_id == song_id).first()
    if ps:
        db.delete(ps)
        db.commit()
    return {"status": "success"}

@app.delete("/api/playlists/{playlist_id}")
def delete_playlist(playlist_id: int, user: UserModel = Depends(get_current_user_from_header), db: Session = Depends(get_db)):
    playlist = db.query(PlaylistModel).filter(PlaylistModel.id == playlist_id, PlaylistModel.user_id == user.id).first()
    if not playlist:
        raise HTTPException(status_code=404, detail="Playlist not found")
        
    # Delete related mappings
    db.query(PlaylistSongModel).filter(PlaylistSongModel.playlist_id == playlist.id).delete()
    db.delete(playlist)
    db.commit()
    return {"status": "success"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
