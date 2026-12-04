# ROADGUARD AI

**Intelligent Road Accident Detection and Early Warning System: Comparing Frame-Based and Temporal Video Analysis with a Focus on Near-Miss Events.**

ROADGUARD AI is a full-stack computer vision and deep learning web application built with **React + Tailwind CSS + Recharts** on the frontend and **Python FastAPI + OpenCV + YOLOv8 + PyTorch + FFmpeg** on the backend.

---

## Key Features

1. **Dashboard**:
   - Displays total vehicles & pedestrians detected, near-miss events, accident alerts, system risk overview, recent detection history, and Model A vs. Model B latency summaries.
   - Shows clearly labeled **Demonstration Data** until a real video is processed, then automatically switches to live analyzed telemetry.
2. **Video Analysis**:
   - Upload `.mp4`, `.avi`, or `.mov` traffic videos.
   - Real **YOLOv8 (`yolov8n.pt`)** inference detecting `car`, `bus`, `truck`, `motorcycle`, and `pedestrian`.
   - Deterministic Hungarian IoU + velocity multi-object tracking (`#ID`).
   - Annotated output video transcoded with **FFmpeg (H.264)** for browser playback and download.
3. **Near-Miss Detection**:
   - Estimates approximate image-plane inter-object spacing, relative closing velocity, and **Time-to-Collision (TTC)** when trajectories converge.
   - Classifies frames into `NORMAL`, `WARNING`, and `HIGH RISK`.
   - Distinguishes **Near-Miss** events from **Potential Collisions** and **Confirmed Collisions** (only flagged when sustained multi-frame overlap coincides with abrupt deceleration).
4. **CNN vs. CNN-LSTM Comparison**:
   - **Model A — Frame-Based CNN**: Pretrained `MobileNetV3-Small` spatial feature extractor + instantaneous proximity risk head (*Experimental Prototype*).
   - **Model B — Temporal CNN-LSTM**: Extracts 8-frame sequences of CNN spatial embeddings + tracked kinematic trajectory vectors through a PyTorch `nn.LSTM` temporal sequence model (*Experimental Prototype*).
5. **Analytics & Ground-Truth Evaluation**:
   - Real per-stage latency breakdown (`YOLO`, `Tracking & Risk`, `Model A CNN`, `Model B CNN-LSTM`, `FFmpeg Encoding`).
   - Event timeline and risk distribution charts via Recharts.
   - **Precision, Recall, and F1 Score** are computed **strictly when user-supplied ground-truth interval labels are provided** (never fabricated).
6. **Settings**:
   - Configure YOLO confidence threshold, target processing FPS, risk score thresholds, TTC warning/high-risk thresholds, and model selection (`Both`, `Model A Only`, `Model B Only`).

---

## Local Setup

### Prerequisites
- Python 3.11+ (tested on Python 3.13)
- Node.js 18+ and npm
- FFmpeg (`imageio-ffmpeg` is bundled automatically in `backend/requirements.txt`, or install system `ffmpeg`)

### 1. Backend Setup
```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.\.venv\Scripts\Activate.ps1
# Linux/macOS:
# source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```
> Note: On first inference, YOLOv8 (`yolov8n.pt`) and `MobileNetV3-Small` ImageNet weights are downloaded automatically if not cached.

### 2. Frontend Setup (Development Mode)
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`. Vite proxies `/api/*` requests to `http://127.0.0.1:8000`.

### 3. Production Single-Server Mode
```bash
cd frontend
npm install
npm run build
cd ../backend
uvicorn app.main:app --host 0.0.0.0 --port 8000
```
Open `http://localhost:8000`.

---

## Running on Replit
This repository includes `.replit`, `replit.nix`, and `start.sh`:
1. Import the repository into Replit.
2. Click **Run** — Replit executes `bash start.sh`, installs dependencies, builds the React frontend, and launches FastAPI on port `8000` (mapped to external port `80`).
