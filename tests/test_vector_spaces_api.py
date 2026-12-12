"""Automated API tests for Vector Space Explorer (Module 1: Vector Spaces)."""

import sys
from pathlib import Path

from fastapi.testclient import TestClient

# Ensure backend/ is importable when pytest runs from the repository root
BACKEND_DIR = Path(__file__).resolve().parent.parent / "backend"
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from app.main import app  # noqa: E402

client = TestClient(app)


def test_health_endpoint():
    response = client.get("/api/health")
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert payload["service"] == "Vector Space Explorer API"


def test_examples_endpoint():
    response = client.get("/api/vector-spaces/examples")
    assert response.status_code == 200
    payload = response.json()
    assert len(payload["interactive_presets"]) >= 2
    assert len(payload["conceptual_examples"]) == 6
    titles = {item["title"] for item in payload["conceptual_examples"]}
    assert "Euclidean Plane R^2" in titles
    assert "Line Not Passing Through Origin" in titles


def test_vector_addition_r2_and_r3():
    res_2d = client.post("/api/vector-spaces/add", json={"u": [2, 1], "v": [1, 3]})
    assert res_2d.status_code == 200
    data_2d = res_2d.json()
    assert data_2d["result"] == [3.0, 4.0]
    assert data_2d["exact_result"] == ["3", "4"]
    assert data_2d["commutativity_check"] == [3.0, 4.0]

    res_3d = client.post("/api/vector-spaces/add", json={"u": [1.5, -2, 0], "v": [0.5, 2, 4]})
    assert res_3d.status_code == 200
    data_3d = res_3d.json()
    assert data_3d["result"] == [2.0, 0.0, 4.0]
    assert data_3d["dimension"] == 3


def test_scalar_multiplication():
    res = client.post(
        "/api/vector-spaces/scalar-multiply",
        json={"scalar": -2, "vector": [3, -1.5]},
    )
    assert res.status_code == 200
    data = res.json()
    assert data["result"] == [-6.0, 3.0]
    assert data["exact_result"] == ["-6", "3"]


def test_linear_combination():
    res = client.post(
        "/api/vector-spaces/linear-combination",
        json={"a": 2, "u": [1, 2, -1], "b": -1, "v": [3, -1, 4]},
    )
    assert res.status_code == 200
    data = res.json()
    assert data["result"] == [-1.0, 5.0, -6.0]
    assert data["dimension"] == 3


def test_invalid_inputs_rejected():
    # Mismatched vector dimensions
    mismatch = client.post("/api/vector-spaces/add", json={"u": [1, 2], "v": [1, 2, 3]})
    assert mismatch.status_code == 422

    # Empty vector
    empty = client.post("/api/vector-spaces/scalar-multiply", json={"scalar": 2, "vector": []})
    assert empty.status_code == 422

    # Non-numeric input
    bad_type = client.post(
        "/api/vector-spaces/linear-combination",
        json={"a": "abc", "u": [1, 2], "b": 1, "v": [3, 4]},
    )
    assert bad_type.status_code == 422
