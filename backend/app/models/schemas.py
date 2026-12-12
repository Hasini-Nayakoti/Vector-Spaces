"""Pydantic request and response schemas for Vector Space Explorer."""

import math
from typing import List, Optional
from pydantic import BaseModel, Field, field_validator, model_validator


MAX_DIMENSION = 10


def _validate_finite_vector(values: List[float], field_name: str = "vector") -> List[float]:
    """Validate that a vector is non-empty, within supported dimension bounds, and contains finite numbers."""
    if not values:
        raise ValueError(f"{field_name} must contain at least one component.")
    if len(values) > MAX_DIMENSION:
        raise ValueError(f"{field_name} dimension cannot exceed {MAX_DIMENSION}.")
    for index, component in enumerate(values):
        if not math.isfinite(component):
            raise ValueError(f"{field_name}[{index}] must be a finite real number.")
    return [float(component) for component in values]


def _validate_finite_scalar(value: float, field_name: str = "scalar") -> float:
    """Validate that a scalar value is a finite real number."""
    if not math.isfinite(value):
        raise ValueError(f"{field_name} must be a finite real number.")
    return float(value)


class HealthResponse(BaseModel):
    """Health check response schema."""

    status: str
    service: str
    version: str


class VectorAddRequest(BaseModel):
    """Request body for adding two vectors u and v of equal dimension."""

    u: List[float] = Field(..., description="First vector u in R^n", examples=[[2.0, 3.0]])
    v: List[float] = Field(..., description="Second vector v in R^n", examples=[[-1.0, 4.0]])

    @field_validator("u")
    @classmethod
    def validate_u(cls, value: List[float]) -> List[float]:
        return _validate_finite_vector(value, "u")

    @field_validator("v")
    @classmethod
    def validate_v(cls, value: List[float]) -> List[float]:
        return _validate_finite_vector(value, "v")

    @model_validator(mode="after")
    def check_matching_dimensions(self) -> "VectorAddRequest":
        if len(self.u) != len(self.v):
            raise ValueError(
                f"Dimension mismatch: u has dimension {len(self.u)}, while v has dimension {len(self.v)}."
            )
        return self


class ScalarMultiplyRequest(BaseModel):
    """Request body for scaling a vector by a real scalar."""

    scalar: float = Field(..., description="Real scalar c", examples=[2.5])
    vector: List[float] = Field(..., description="Vector u in R^n", examples=[[2.0, -1.0]])

    @field_validator("scalar")
    @classmethod
    def validate_scalar(cls, value: float) -> float:
        return _validate_finite_scalar(value, "scalar")

    @field_validator("vector")
    @classmethod
    def validate_vector(cls, value: List[float]) -> List[float]:
        return _validate_finite_vector(value, "vector")


class LinearCombinationRequest(BaseModel):
    """Request body for computing a*u + b*v for vectors u, v in R^n."""

    a: float = Field(..., description="Scalar coefficient for u", examples=[2.0])
    u: List[float] = Field(..., description="First vector u in R^n", examples=[[1.0, 2.0]])
    b: float = Field(..., description="Scalar coefficient for v", examples=[-1.0])
    v: List[float] = Field(..., description="Second vector v in R^n", examples=[[3.0, -1.0]])

    @field_validator("a")
    @classmethod
    def validate_a(cls, value: float) -> float:
        return _validate_finite_scalar(value, "a")

    @field_validator("b")
    @classmethod
    def validate_b(cls, value: float) -> float:
        return _validate_finite_scalar(value, "b")

    @field_validator("u")
    @classmethod
    def validate_u(cls, value: List[float]) -> List[float]:
        return _validate_finite_vector(value, "u")

    @field_validator("v")
    @classmethod
    def validate_v(cls, value: List[float]) -> List[float]:
        return _validate_finite_vector(value, "v")

    @model_validator(mode="after")
    def check_matching_dimensions(self) -> "LinearCombinationRequest":
        if len(self.u) != len(self.v):
            raise ValueError(
                f"Dimension mismatch: u has dimension {len(self.u)}, while v has dimension {len(self.v)}."
            )
        return self


class VectorOperationResponse(BaseModel):
    """Standardized response for Vector Spaces interactive calculations."""

    operation: str
    dimension: int
    space_label: str
    result: List[float]
    exact_result: List[str]
    expression: str
    steps: List[str]
    property_illustrated: str
    axiom_note: str
    commutativity_check: Optional[List[float]] = None
    mathematical_disclaimer: str


class InteractivePreset(BaseModel):
    """Built-in vector preset for the Interactive Axiom Explorer."""

    id: str
    label: str
    space: str
    dimension: int
    u: List[float]
    v: List[float]
    a: float
    b: float
    description: str


class ConceptExample(BaseModel):
    """Conceptual vector space example or non-example."""

    id: str
    title: str
    is_vector_space: bool
    notation: str
    summary: str
    reason: str
    key_test: str


class VectorSpaceExamplesResponse(BaseModel):
    """Response payload for GET /api/vector-spaces/examples."""

    interactive_presets: List[InteractivePreset]
    conceptual_examples: List[ConceptExample]
