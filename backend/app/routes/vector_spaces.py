"""API routes for Member 1 Module: Vector Spaces."""

from fastapi import APIRouter

from app.models.schemas import (
    LinearCombinationRequest,
    ScalarMultiplyRequest,
    VectorAddRequest,
    VectorOperationResponse,
    VectorSpaceExamplesResponse,
)
from app.services import vector_operations

router = APIRouter(prefix="/api/vector-spaces", tags=["Vector Spaces"])


@router.get("/examples", response_model=VectorSpaceExamplesResponse)
def get_examples() -> VectorSpaceExamplesResponse:
    """Return built-in interactive presets and vector space examples/non-examples."""
    return vector_operations.get_vector_space_examples()


@router.post("/add", response_model=VectorOperationResponse)
def add_vectors(payload: VectorAddRequest) -> VectorOperationResponse:
    """Add two equal-dimension vectors u and v."""
    return vector_operations.add_vectors(payload.u, payload.v)


@router.post("/scalar-multiply", response_model=VectorOperationResponse)
def scalar_multiply(payload: ScalarMultiplyRequest) -> VectorOperationResponse:
    """Multiply a vector u by a real scalar c."""
    return vector_operations.scalar_multiply(payload.scalar, payload.vector)


@router.post("/linear-combination", response_model=VectorOperationResponse)
def linear_combination(payload: LinearCombinationRequest) -> VectorOperationResponse:
    """Compute the linear combination a*u + b*v."""
    return vector_operations.linear_combination(payload.a, payload.u, payload.b, payload.v)
