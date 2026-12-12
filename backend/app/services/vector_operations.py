"""Mathematical computation services for the Vector Spaces module."""

from typing import List
import numpy as np
import sympy as sp

from app.models.schemas import (
    ConceptExample,
    InteractivePreset,
    VectorOperationResponse,
    VectorSpaceExamplesResponse,
)

MATHEMATICAL_DISCLAIMER = (
    "Numerical examples illustrate how an axiom behaves for specific inputs, "
    "but they do not prove that an arbitrary set is a vector space. A complete proof "
    "requires verifying all axioms for every allowed element and scalar."
)


def _to_exact_sympy(value: float) -> sp.Expr:
    """Convert a float into an exact SymPy Rational when cleanly representable."""
    return sp.Rational(str(value))


def _format_sympy(expr: sp.Expr) -> str:
    """Format a SymPy expression cleanly as an integer, fraction, or simplified string."""
    simplified = sp.simplify(expr)
    return str(simplified)


def _space_label(dimension: int) -> str:
    """Return a readable Euclidean space label such as R^2 or R^3."""
    return f"R^{dimension}"


def add_vectors(u: List[float], v: List[float]) -> VectorOperationResponse:
    """Compute vector addition u + v using NumPy and exact SymPy arithmetic."""
    u_arr = np.asarray(u, dtype=float)
    v_arr = np.asarray(v, dtype=float)
    sum_arr = u_arr + v_arr
    commuted_arr = v_arr + u_arr

    exact_u = [_to_exact_sympy(val) for val in u]
    exact_v = [_to_exact_sympy(val) for val in v]
    exact_sum = [eu + ev for eu, ev in zip(exact_u, exact_v)]

    steps = [
        f"Component {idx + 1}: ({_format_sympy(eu)}) + ({_format_sympy(ev)}) = {_format_sympy(es)}"
        for idx, (eu, ev, es) in enumerate(zip(exact_u, exact_v, exact_sum))
    ]

    dim = len(u)
    space = _space_label(dim)
    u_str = ", ".join(_format_sympy(eu) for eu in exact_u)
    v_str = ", ".join(_format_sympy(ev) for ev in exact_v)
    res_str = ", ".join(_format_sympy(es) for es in exact_sum)

    return VectorOperationResponse(
        operation="vector_addition",
        dimension=dim,
        space_label=space,
        result=[round(float(x), 10) for x in sum_arr.tolist()],
        exact_result=[_format_sympy(es) for es in exact_sum],
        expression=f"({u_str}) + ({v_str}) = ({res_str})",
        steps=steps,
        property_illustrated="Closure Under Addition & Commutativity (u + v = v + u)",
        axiom_note=(
            f"Because both u and v are {dim}-tuples of real numbers, their component-wise sum "
            f"also lies in {space}. Notice also that v + u produces the exact same vector."
        ),
        commutativity_check=[round(float(x), 10) for x in commuted_arr.tolist()],
        mathematical_disclaimer=MATHEMATICAL_DISCLAIMER,
    )


def scalar_multiply(scalar: float, vector: List[float]) -> VectorOperationResponse:
    """Compute scalar multiplication c * u using NumPy and exact SymPy arithmetic."""
    u_arr = np.asarray(vector, dtype=float)
    scaled_arr = float(scalar) * u_arr

    exact_c = _to_exact_sympy(scalar)
    exact_u = [_to_exact_sympy(val) for val in vector]
    exact_scaled = [exact_c * eu for eu in exact_u]

    steps = [
        f"Component {idx + 1}: ({_format_sympy(exact_c)}) * ({_format_sympy(eu)}) = {_format_sympy(es)}"
        for idx, (eu, es) in enumerate(zip(exact_u, exact_scaled))
    ]

    dim = len(vector)
    space = _space_label(dim)
    u_str = ", ".join(_format_sympy(eu) for eu in exact_u)
    res_str = ", ".join(_format_sympy(es) for es in exact_scaled)

    if scalar == 0:
        extra = "Scaling by 0 yields the additive identity (zero vector) in " + space + "."
    elif scalar < 0:
        extra = "A negative scalar reverses the vector's direction while keeping it inside " + space + "."
    else:
        extra = f"Scaling by {_format_sympy(exact_c)} stretches or shrinks the vector while remaining in {space}."

    return VectorOperationResponse(
        operation="scalar_multiplication",
        dimension=dim,
        space_label=space,
        result=[round(float(x), 10) for x in scaled_arr.tolist()],
        exact_result=[_format_sympy(es) for es in exact_scaled],
        expression=f"{_format_sympy(exact_c)} * ({u_str}) = ({res_str})",
        steps=steps,
        property_illustrated="Closure Under Scalar Multiplication (c * u in V)",
        axiom_note=extra,
        mathematical_disclaimer=MATHEMATICAL_DISCLAIMER,
    )


def linear_combination(a: float, u: List[float], b: float, v: List[float]) -> VectorOperationResponse:
    """Compute a*u + b*v using NumPy and exact SymPy arithmetic."""
    u_arr = np.asarray(u, dtype=float)
    v_arr = np.asarray(v, dtype=float)
    combo_arr = float(a) * u_arr + float(b) * v_arr

    exact_a = _to_exact_sympy(a)
    exact_b = _to_exact_sympy(b)
    exact_u = [_to_exact_sympy(val) for val in u]
    exact_v = [_to_exact_sympy(val) for val in v]
    exact_combo = [exact_a * eu + exact_b * ev for eu, ev in zip(exact_u, exact_v)]

    steps = [
        (
            f"Component {idx + 1}: ({_format_sympy(exact_a)})*({_format_sympy(eu)}) "
            f"+ ({_format_sympy(exact_b)})*({_format_sympy(ev)}) = {_format_sympy(ec)}"
        )
        for idx, (eu, ev, ec) in enumerate(zip(exact_u, exact_v, exact_combo))
    ]

    dim = len(u)
    space = _space_label(dim)
    u_str = ", ".join(_format_sympy(eu) for eu in exact_u)
    v_str = ", ".join(_format_sympy(ev) for ev in exact_v)
    res_str = ", ".join(_format_sympy(ec) for ec in exact_combo)

    return VectorOperationResponse(
        operation="linear_combination",
        dimension=dim,
        space_label=space,
        result=[round(float(x), 10) for x in combo_arr.tolist()],
        exact_result=[_format_sympy(ec) for ec in exact_combo],
        expression=f"{_format_sympy(exact_a)}*({u_str}) + {_format_sympy(exact_b)}*({v_str}) = ({res_str})",
        steps=steps,
        property_illustrated="Combined Closure & Distributivity (a*u + b*v in V)",
        axiom_note=(
            f"Combining scalar multiplication and vector addition shows that {space} is closed under "
            "linear combinations. When a = b, this also demonstrates distributivity: a*(u + v) = a*u + a*v."
        ),
        mathematical_disclaimer=MATHEMATICAL_DISCLAIMER,
    )


def get_vector_space_examples() -> VectorSpaceExamplesResponse:
    """Return built-in interactive vector presets and conceptual examples/non-examples."""
    interactive_presets = [
        InteractivePreset(
            id="r2-standard",
            label="R^2 Standard Pair",
            space="R^2",
            dimension=2,
            u=[2.0, 1.0],
            v=[1.0, 3.0],
            a=2.0,
            b=1.0,
            description="Two non-parallel vectors in R^2 illustrating the parallelogram law of addition.",
        ),
        InteractivePreset(
            id="r2-inverse",
            label="R^2 Additive Inverse",
            space="R^2",
            dimension=2,
            u=[3.0, -2.0],
            v=[-3.0, 2.0],
            a=1.0,
            b=1.0,
            description="A vector and its additive inverse summing to the zero vector (0, 0).",
        ),
        InteractivePreset(
            id="r3-engineering",
            label="R^3 Force Vectors",
            space="R^3",
            dimension=3,
            u=[2.0, -1.0, 3.0],
            v=[-1.0, 4.0, 1.0],
            a=1.5,
            b=2.0,
            description="Two 3D force components in R^3 demonstrating 3D closure and scaling.",
        ),
        InteractivePreset(
            id="r3-orthogonal",
            label="R^3 Basis-Like Pair",
            space="R^3",
            dimension=3,
            u=[1.0, 0.0, 2.0],
            v=[0.0, 3.0, -1.0],
            a=2.0,
            b=-1.0,
            description="Sparse 3D vectors showing component-wise linear combinations.",
        ),
    ]

    conceptual_examples = [
        ConceptExample(
            id="r2",
            title="Euclidean Plane R^2",
            is_vector_space=True,
            notation="R^2 = {(x, y) : x, y in R}",
            summary="All ordered pairs of real numbers with component-wise addition and scalar multiplication.",
            reason="Every axiom holds universally because real-number addition and multiplication satisfy closure, commutativity, associativity, and distributivity.",
            key_test="Zero vector is (0, 0); inverse of (x, y) is (-x, -y).",
        ),
        ConceptExample(
            id="r3",
            title="Euclidean Space R^3",
            is_vector_space=True,
            notation="R^3 = {(x, y, z) : x, y, z in R}",
            summary="All ordered triples of real numbers used extensively in 3D mechanics, robotics, and graphics.",
            reason="Closed under component-wise addition and real scalar scaling, with additive identity (0, 0, 0).",
            key_test="c*(x, y, z) = (cx, cy, cz) remains in R^3 for all c in R.",
        ),
        ConceptExample(
            id="polynomials",
            title="Set of Real Polynomials P(R)",
            is_vector_space=True,
            notation="P(R) = {a_0 + a_1*t + ... + a_n*t^n : a_i in R}",
            summary="Polynomials of arbitrary degree with standard term-by-term addition and scalar multiplication.",
            reason="Adding or scaling polynomials never introduces negative exponents or non-polynomial terms, and the zero polynomial p(t) = 0 acts as the additive identity.",
            key_test="(2 + 3t) + (1 - 3t) = 3, which is still a polynomial.",
        ),
        ConceptExample(
            id="line-origin",
            title="Line Through the Origin in R^2",
            is_vector_space=True,
            notation="L = {(x, 2x) : x in R}",
            summary="A 1D line passing directly through (0, 0), such as y = 2x.",
            reason="Contains (0, 0), and both (x1, 2x1) + (x2, 2x2) = (x1+x2, 2(x1+x2)) and c*(x, 2x) = (cx, 2(cx)) stay on the line.",
            key_test="Satisfies y = 2x after both addition and scalar multiplication.",
        ),
        ConceptExample(
            id="line-shifted",
            title="Line Not Passing Through Origin",
            is_vector_space=False,
            notation="L' = {(x, 2x + 1) : x in R}",
            summary="A shifted line y = 2x + 1 that misses the origin (0, 0).",
            reason="Fails multiple axioms immediately: (0, 0) is not in L' because 0 != 2(0) + 1. Also fails closure: (0, 1) + (1, 3) = (1, 4), and 4 != 2(1) + 1.",
            key_test="Counterexample: (0, 1) in L', but 2*(0, 1) = (0, 2) is not in L'.",
        ),
        ConceptExample(
            id="first-quadrant",
            title="First Quadrant in R^2",
            is_vector_space=False,
            notation="Q1 = {(x, y) in R^2 : x >= 0 and y >= 0}",
            summary="Points with non-negative coordinates under standard R^2 addition and real scalars.",
            reason="Although closed under addition and containing (0, 0), it fails closure under scalar multiplication for negative scalars and lacks additive inverses.",
            key_test="Counterexample: (2, 3) in Q1, but (-1)*(2, 3) = (-2, -3) is not in Q1.",
        ),
    ]

    return VectorSpaceExamplesResponse(
        interactive_presets=interactive_presets,
        conceptual_examples=conceptual_examples,
    )
