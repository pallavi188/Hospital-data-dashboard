# Hospital Patient Records Dashboard

This project is a Flask backend plus Vite/React frontend dashboard built around the AV Healthcare Analytics dataset.

## Project Structure

All project files are in the repository root:

- `app.py` - Flask API server
- `data.py` - dataset loading and aggregation helpers
- `dataset.csv` - source dataset used by the backend
- `src/App.jsx` - React dashboard UI
- `src/main.jsx` - React entry point
- `package.json` - Vite frontend config

## Prerequisites

- Python 3.13 or compatible
- Node.js 18+ recommended

## Setup

### 1. Backend dependencies

Install the Python requirements into the local virtual environment:

```powershell
c:\Users\BITPATNA\Desktop\HospitalPatientRecords\.venv\Scripts\python.exe -m pip install -r requirements-3.txt
```

### 2. Frontend dependencies

Install the Node packages from the project root:

```powershell
npm install
```

## Run the project

Start the backend in one terminal:

```powershell
c:\Users\BITPATNA\Desktop\HospitalPatientRecords\.venv\Scripts\python.exe app.py
```

Start the frontend in another terminal:

```powershell
npm run dev
```

Open the dashboard at:

```text
http://localhost:5173/
```

The Flask API runs at:

```text
http://127.0.0.1:5000
```

## API Endpoints

| Endpoint                         | Description                                                   |
| -------------------------------- | ------------------------------------------------------------- |
| `GET /api/summary`               | KPI cards: total patients, avg stay, top department, severity |
| `GET /api/age-distribution`      | Patient count by age group                                    |
| `GET /api/admission-trends`      | Count by admission type                                       |
| `GET /api/disease-frequency`     | Top 10 departments/diagnoses                                  |
| `GET /api/severity-distribution` | Illness severity breakdown                                    |

## Features

- Summary KPI cards
- Age distribution bar chart
- Severity of illness pie chart
- Admissions by type horizontal bar chart
- Top 10 departments/diagnoses bar chart
- Skeleton loading states
- Responsive layout

## Notes

- The backend expects `dataset.csv` in the project root.
- If you download a fresh copy from Kaggle, rename `train_data.csv` to `dataset.csv` and place it in this folder.

## Tech Stack

- Backend: Python, Flask, Flask-CORS, Pandas
- Frontend: React, Vite, Recharts
- Dataset: AV Healthcare Analytics II (Kaggle)
