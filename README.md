# Vector Space Explorer

**An Interactive Guide to Vector Spaces, Basis and Dimension**  
*Engineering Mathematics — Module 2 Five-Member Team Project*

Vector Space Explorer is a modular educational web application that pairs clean linear algebra explanations with live NumPy/SymPy backend calculations and interactive Plotly.js 2D/3D visualizations.

---

## Features (Phase 1)

- **Modern Engineering Math Dashboard**: Overview, 5 module status cards, visual learning roadmap, and quick-start guide.
- **Module 1 — Vector Spaces (Complete)**:
  - **Introduction**: Vectors, vector spaces, scalar fields, vector elements, and engineering applications.
  - **Eight Vector Space Axioms**: Dedicated cards with mathematical notation, simple explanations, examples, and meanings.
  - **Interactive Axiom Explorer**: Live $\mathbb{R}^2$ and $\mathbb{R}^3$ vector addition, scalar multiplication, and linear combinations powered by FastAPI (NumPy + SymPy) with Plotly.js 2D/3D plots and a clear distinction between numerical examples and formal proofs.
  - **Examples & Non-Examples**: $\mathbb{R}^2$, $\mathbb{R}^3$, real polynomials $\mathcal{P}(\mathbb{R})$, line through the origin, shifted line, and first quadrant with visual comparison.
  - **Learning Summary & Quiz**: Key takeaways, formulas, common mistakes, and an instant-feedback knowledge check quiz.
- **Modules 2–5 Placeholders**: Clean route placeholders ready for independent member development without conflicts.
- **About Project Page**: Objectives, learning outcomes, team ownership, technology stack, and curriculum coverage.

---

## Technology Stack

### Frontend
- React.js + Vite
- Tailwind CSS
- React Router DOM
- Lucide React Icons
- Plotly.js (`plotly.js-dist-min`)
- Axios

### Backend
- Python + FastAPI
- Pydantic (request/response validation)
- NumPy (numerical vector evaluation)
- SymPy (exact rational/symbolic arithmetic)
- Uvicorn (ASGI server)

---

## Team Member Responsibilities

| Member | Assigned Module | Route | Status |
| :--- | :--- | :--- | :--- |
| **Srinandan** | Vector Spaces | `/vector-spaces` | Available |
| **Anudeep** | Vector Operations | `/vector-operations` | Under Development |
| **Vaishnavi** | Subspace Analyzer | `/subspaces` | Under Development |
| **Hasini** | Linear Independence Tester | `/independence` | Under Development |
| **Prem** | Basis & Dimension | `/basis-dimension` | Under Development |

---

## Folder Structure

```text
Math Project YT2/
├── frontend/
│   ├── src/
│   │   ├── components/       # Shared UI components (PlotlyChart, SectionCard, StatusBadge, ModulePlaceholder)
│   │   ├── data/             # Shared module registry & navigation definitions
│   │   ├── layouts/          # MainLayout (desktop sidebar + mobile drawer)
│   │   ├── pages/
│   │   │   ├── Dashboard/
│   │   │   ├── VectorSpaces/ # Member 1 complete implementation
│   │   │   ├── VectorOperations/
│   │   │   ├── Subspaces/
│   │   │   ├── Independence/
│   │   │   ├── BasisDimension/
│   │   │   └── About/
│   │   ├── services/         # Axios API client & endpoint wrappers
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── app/
│   │   ├── models/           # Pydantic schemas
│   │   ├── routes/           # FastAPI route handlers per module
│   │   ├── services/         # Pure NumPy / SymPy mathematical logic
│   │   └── main.py           # FastAPI app, CORS, and router registration
│   └── requirements.txt
├── tests/
│   └── test_vector_spaces_api.py
├── README.md
└── .gitignore
```

---

## Installation & Run Instructions (Windows PowerShell)

### Prerequisites
- **Node.js** (v18+ or v20+) and **npm**
- **Python** (3.10+) and **pip**

### 1. Backend Setup & Startup

Open a PowerShell terminal in the project root:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

The FastAPI server runs at `http://127.0.0.1:8000` (interactive docs at `http://127.0.0.1:8000/docs`).

### 2. Frontend Setup & Startup

Open a second PowerShell terminal in the project root:

```powershell
cd frontend
npm install
npm run dev
```

The Vite frontend runs at `http://localhost:5173`.

### 3. Running Backend Tests

From the project root (with the backend virtual environment activated):

```powershell
pytest tests/
```

---

## API Endpoint Documentation

### `GET /api/health`
Returns service health status.

### `GET /api/vector-spaces/examples`
Returns built-in $\mathbb{R}^2$/$\mathbb{R}^3$ presets for the Interactive Axiom Explorer and conceptual examples/non-examples.

### `POST /api/vector-spaces/add`
Adds two equal-dimension vectors `u` and `v`.
```json
{
  "u": [2, 1],
  "v": [1, 3]
}
```

### `POST /api/vector-spaces/scalar-multiply`
Multiplies a vector by a real scalar.
```json
{
  "scalar": 2.5,
  "vector": [2, -1]
}
```

### `POST /api/vector-spaces/linear-combination`
Computes `a*u + b*v` for equal-dimension vectors `u` and `v`.
```json
{
  "a": 2,
  "u": [1, 2],
  "b": -1,
  "v": [3, -1]
}
```

All calculation endpoints validate vector dimensions, reject empty/non-finite inputs with HTTP `422`, and return decimal results, exact SymPy expressions, component steps, and the illustrated axiom.

---

## Integration Guide for Team Members (Members 2–5)

To build your module independently without merge conflicts:

1. **Backend Math Logic (`backend/app/services/`)**:
   - Create a dedicated service file (e.g., `vector_ops_service.py`, `subspace_service.py`, `independence_service.py`, `basis_service.py`).
   - Keep NumPy/SymPy logic strictly inside `services/` with no FastAPI dependencies.
2. **Backend Schemas & Routes (`backend/app/models/`, `backend/app/routes/`)**:
   - Add your Pydantic request/response models (or create a module schema file).
   - Create a dedicated router file in `backend/app/routes/` with a unique prefix (e.g., `/api/vector-operations`, `/api/subspaces`, `/api/independence`, `/api/basis-dimension`).
   - Register your router in `backend/app/main.py` using `app.include_router(...)`.
3. **Frontend API Client (`frontend/src/services/api.js`)**:
   - Export a module-specific API helper object using the shared `apiClient` and `getApiErrorMessage`.
4. **Frontend Page (`frontend/src/pages/<YourModule>/`)**:
   - Replace the `<ModulePlaceholder />` inside your assigned page component (`VectorOperationsPage.jsx`, `SubspacesPage.jsx`, `IndependencePage.jsx`, or `BasisDimensionPage.jsx`).
   - Reuse `SectionCard`, `StatusBadge`, and `PlotlyChart` from `src/components/` rather than duplicating styles.
5. **Module Status (`frontend/src/data/modules.js`)**:
   - Update your module's `status` from `'under-development'` to `'available'` once complete.

---

## Deployment Guide (Render)

You can deploy both the **FastAPI Backend** and **React + Vite Frontend** on [Render](https://render.com) using a single Blueprint:

### Option A: One-Click Blueprint Deploy (Recommended)
1. Sign in to [Render](https://render.com) with GitHub.
2. Click **New +** → **Blueprint** and connect `Hasini-Nayakoti/Vector-Spaces`.
3. Render reads [`render.yaml`](./render.yaml) and automatically provisions both services:
   - `vector-space-explorer-api` (Python Web Service, Free plan)
   - `vector-space-explorer-frontend` (Static Site, automatically wired to the backend URL via `VITE_API_BASE_URL` and configured with SPA routing rewrites)
4. Click **Apply** and wait for both builds to finish, then open the `vector-space-explorer-frontend` URL.

### Option B: Manual Setup on Render
1. **Backend Web Service**:
   - Root Directory: `backend`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - Environment Variable: `PYTHON_VERSION=3.12.10`
2. **Frontend Static Site**:
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Publish Directory: `dist`
   - Environment Variable: `VITE_API_BASE_URL` = your Render backend URL (e.g., `https://vector-space-explorer-api.onrender.com`)
   - Redirects/Rewrites rule: Source `/*` → Destination `/index.html` → Action `Rewrite`

