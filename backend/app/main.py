"""FastAPI entry point for Vector Space Explorer."""

import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.models.schemas import HealthResponse
from app.routes import vector_spaces

app = FastAPI(
    title="Vector Space Explorer API",
    description="Educational Engineering Mathematics API for Module 2: Vector Spaces, Basis and Dimension.",
    version="1.0.0",
)

default_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:4173",
    "http://127.0.0.1:4173",
]

extra_origins_raw = os.getenv("ALLOWED_ORIGINS", "")
extra_origins = [origin.strip() for origin in extra_origins_raw.split(",") if origin.strip()]

# Allow local Vite servers, explicit ALLOWED_ORIGINS, and Vercel/Render deployments
app.add_middleware(
    CORSMiddleware,
    allow_origins=default_origins + extra_origins,
    allow_origin_regex=r"https://.*\.(vercel\.app|onrender\.com)",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health", response_model=HealthResponse, tags=["Health"])
def health_check() -> HealthResponse:
    """Verify that the backend service is running."""
    return HealthResponse(
        status="ok",
        service="Vector Space Explorer API",
        version="1.0.0",
    )


# Member 1: Vector Spaces (Srinandan)
app.include_router(vector_spaces.router)

# Future team member routers can be mounted cleanly below:
# Member 2: Vector Operations (Anudeep)
# Member 3: Subspace Analyzer (Vaishnavi)
# Member 4: Linear Independence Tester (Hasini)
# Member 5: Basis & Dimension (Prem)
