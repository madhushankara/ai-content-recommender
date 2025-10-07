# 📦 Installation Guide

## System Requirements
- Python 3.9 or higher
- Node.js 14 or higher  
- 2 GB free RAM
- Modern web browser

## Step-by-Step Installation

### 1. Install Python Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Install Node.js Dependencies
```bash
cd frontend
npm install
```

### 3. Verify Installation
```bash
# Check Python version
python --version

# Check Node version
node --version
npm --version

# Test backend
cd backend
python -c "import flask; print('Flask installed successfully')"

# Test frontend
cd frontend
npm list react --depth=0
```

### 4. Quick Start

#### Windows Users
Double-click `start-all.bat` to start both servers

#### Linux/Mac Users
```bash
chmod +x *.sh
./start-all.sh
```

#### Manual Start
```bash
# Terminal 1 - Backend
cd backend
python app.py

# Terminal 2 - Frontend  
cd frontend
npm start
```

### 5. Access Application
Open browser to: `http://localhost:3000`

## Troubleshooting

### Python Issues
```bash
# If python command not found
python3 app.py

# If pip not found
python -m pip install -r requirements.txt

# Virtual environment (recommended)
python -m venv venv
source venv/bin/activate  # Linux/Mac
venv\Scripts\activate    # Windows
pip install -r requirements.txt
```

### Node.js Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Use different package manager
yarn install  # if you have yarn
```

### Port Conflicts
- Backend default: 5000 (change with FLASK_PORT env var)
- Frontend default: 3000 (React will offer 3001 if occupied)

### Permission Issues (Linux/Mac)
```bash
chmod +x start-all.sh
sudo chown -R $USER:$USER node_modules
```

## Production Deployment

### Backend (Flask)
```bash
# Install production server
pip install gunicorn

# Run with gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Frontend (React)
```bash
# Build for production
npm run build

# Serve static files
npx serve -s build -l 3000
```

### Environment Variables
```bash
# Backend
export FLASK_ENV=production
export FLASK_PORT=5000

# Optional: YouTube API key for real data
export YOUTUBE_API_KEY=your_api_key_here
```

## Docker Setup (Optional)

### Dockerfile - Backend
```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 5000
CMD ["python", "app.py"]
```

### Dockerfile - Frontend
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    depends_on:
      - backend
```
