export const INTRO_CONCEPTS = [
  {
    id: 'vector',
    title: 'What is a Vector?',
    summary:
      'In engineering, a vector can be viewed geometrically as a quantity with magnitude and direction, algebraically as an ordered tuple (x₁, x₂, …, xₙ), or abstractly as any object that can be added and scaled.',
    example: 'Examples: Force F = (3, 4) N in R², velocity (10, -2, 5) m/s in R³, or polynomial p(t) = 2 + 5t.',
  },
  {
    id: 'vector-space',
    title: 'What is a Vector Space?',
    summary:
      'A vector space (V, +, ·) over a field F is a non-empty set V of objects called vectors equipped with two operations—vector addition (+) and scalar multiplication (·)—that obey eight fundamental algebraic axioms.',
    example: 'Think of a vector space as a closed, self-consistent playground: adding or scaling vectors never leaves the set.',
  },
  {
    id: 'field',
    title: 'What is a Field?',
    summary:
      'A field F is the number system from which scalars are drawn. It supports addition, subtraction, multiplication, and division by non-zero numbers. In most engineering mathematics courses, the scalar field is the real numbers R (or complex numbers C in signal processing).',
    example: 'When we compute 2.5 · (4, -2) = (10, -5), the number 2.5 is a scalar from the field R.',
  },
  {
    id: 'elements',
    title: 'Elements of a Vector Space',
    summary:
      'Vectors do not have to look like arrows! Anything that satisfies the addition and scaling rules qualifies as a vector element inside its respective space.',
    example: 'Common elements: n-tuples in Rⁿ, polynomials in P(R), m × n matrices Mₘₓₙ, and continuous signals f(t).',
  },
];

export const ENGINEERING_APPLICATIONS = [
  {
    domain: 'Structural & Mechanical Engineering',
    detail: 'Equilibrium of forces, stress tensors, and mode shapes of vibrating structures live in vector spaces.',
  },
  {
    domain: 'Control Systems & Robotics',
    detail: 'State-space representations ẋ = Ax + Bu describe robot positions, velocities, and actuator inputs in Rⁿ.',
  },
  {
    domain: 'Signal & Image Processing',
    detail: 'Audio waveforms and images are decomposed as linear combinations of Fourier or wavelet basis vectors.',
  },
  {
    domain: 'Data Science & Computer Graphics',
    detail: '3D meshes, camera transforms, and high-dimensional feature embeddings rely directly on vector space structure.',
  },
];

export const EIGHT_AXIOMS = [
  {
    number: 1,
    name: 'Closure Under Addition',
    expression: '∀ u, v ∈ V,  u + v ∈ V',
    simpleExplanation: 'Adding any two vectors in the set always produces another vector that stays inside the same set.',
    example: 'In R²: (2, 1) + (1, 3) = (3, 4), which is still an ordered pair in R².',
    meaning: 'The set has no "gaps" or boundary leaks under addition—you never step outside V when combining two vectors.',
  },
  {
    number: 2,
    name: 'Commutativity of Addition',
    expression: '∀ u, v ∈ V,  u + v = v + u',
    simpleExplanation: 'The order in which you add two vectors does not change the resulting vector.',
    example: '(2, -1) + (4, 5) = (6, 4) and (4, 5) + (2, -1) = (6, 4).',
    meaning: 'Geometrically, placing v after u reaches the exact same tip as placing u after v (the parallelogram law).',
  },
  {
    number: 3,
    name: 'Associativity of Addition',
    expression: '∀ u, v, w ∈ V,  (u + v) + w = u + (v + w)',
    simpleExplanation: 'When adding three or more vectors, how you group the parentheses does not matter.',
    example: '((1, 0) + (0, 2)) + (3, 1) = (1, 2) + (3, 1) = (4, 3) = (1, 0) + ((0, 2) + (3, 1)).',
    meaning: 'Allows us to write sums like u + v + w unambiguously without worrying about grouping order.',
  },
  {
    number: 4,
    name: 'Existence of Additive Identity',
    expression: '∃ 0 ∈ V  such that  ∀ u ∈ V,  u + 0 = u',
    simpleExplanation: 'There is a special "zero vector" in V that leaves every vector unchanged when added to it.',
    example: 'In R³: 0 = (0, 0, 0), and (5, -2, 7) + (0, 0, 0) = (5, -2, 7).',
    meaning: 'Provides a neutral origin/reference point. If a subset does not contain 0, it immediately fails to be a vector space.',
  },
  {
    number: 5,
    name: 'Existence of Additive Inverse',
    expression: '∀ u ∈ V,  ∃ (-u) ∈ V  such that  u + (-u) = 0',
    simpleExplanation: 'Every vector has an opposite vector in V that cancels it back to the zero vector.',
    example: 'For u = (3, -4) in R², its inverse is -u = (-3, 4), and (3, -4) + (-3, 4) = (0, 0).',
    meaning: 'Makes vector subtraction u - v = u + (-v) well-defined and guarantees equations like u + x = v can be solved.',
  },
  {
    number: 6,
    name: 'Closure Under Scalar Multiplication',
    expression: '∀ c ∈ F, ∀ u ∈ V,  c · u ∈ V',
    simpleExplanation: 'Multiplying any vector in V by any scalar from the field F keeps the result inside V.',
    example: 'In R²: -2 · (3, -1) = (-6, 2) ∈ R². (Notice Q₁ fails this when c < 0!)',
    meaning: 'You can stretch, shrink, or flip any vector by any real scalar without exiting the space.',
  },
  {
    number: 7,
    name: 'Distributivity Over Vector Addition',
    expression: '∀ c ∈ F, ∀ u, v ∈ V,  c · (u + v) = c · u + c · v',
    simpleExplanation: 'Scaling a sum of two vectors gives the same result as scaling each vector first and then adding.',
    example: '2 · ((1, 2) + (3, -1)) = 2 · (4, 1) = (8, 2), and 2(1, 2) + 2(3, -1) = (2, 4) + (6, -2) = (8, 2).',
    meaning: 'Ensures scalar scaling acts uniformly across linear combinations—the cornerstone of linearity.',
  },
  {
    number: 8,
    name: 'Distributivity Over Scalar Addition',
    expression: '∀ c, d ∈ F, ∀ u ∈ V,  (c + d) · u = c · u + d · u',
    simpleExplanation: 'Multiplying a vector by a sum of two scalars equals adding the two individually scaled vectors.',
    example: '(2 + 3) · (1, -2) = 5 · (1, -2) = (5, -10) = 2(1, -2) + 3(1, -2).',
    meaning: 'Connects scalar arithmetic in the field F smoothly to vector addition in V.',
  },
];

export const LEARNING_TAKEAWAYS = [
  'A vector space requires four ingredients: a non-empty set V, a scalar field F, vector addition (+), and scalar multiplication (·).',
  'All eight axioms must hold universally for every allowed vector and scalar—not just for a handful of convenient numbers.',
  'The zero vector 0 is unique and mandatory: any subset of Rⁿ that excludes the origin cannot be a vector space.',
  'Vector spaces include much more than arrows in R² or R³—polynomials, matrices, and continuous functions also form vector spaces.',
];

export const IMPORTANT_FORMULAS = [
  { label: 'Vector Addition in Rⁿ', formula: 'u + v = (u₁ + v₁, u₂ + v₂, …, uₙ + vₙ)' },
  { label: 'Scalar Multiplication', formula: 'c · u = (c·u₁, c·u₂, …, c·uₙ)' },
  { label: 'Linear Combination', formula: 'w = a·u + b·v' },
  { label: 'Additive Inverse', formula: 'u + (-u) = 0' },
  { label: 'Distributivity Laws', formula: 'c(u + v) = cu + cv  and  (c + d)u = cu + du' },
];

export const COMMON_MISTAKES = [
  {
    mistake: 'Assuming a few numeric checks prove a set is a vector space.',
    correction:
      'Numeric examples only illustrate axioms or find counterexamples. A formal proof must hold for arbitrary elements.',
  },
  {
    mistake: 'Forgetting to check negative scalars for closure.',
    correction:
      'Sets like the first quadrant {(x, y) : x ≥ 0, y ≥ 0} pass addition closure and contain (0, 0), yet fail when c = -1.',
  },
  {
    mistake: 'Treating any straight line in R² as a vector space.',
    correction:
      'Only lines passing through the origin (0, 0) are vector spaces; shifted lines like y = 2x + 1 fail the zero-vector and closure tests.',
  },
];

export const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    question: 'Which of the following subsets of R² IS a valid vector space under standard operations?',
    options: [
      'L₁ = {(x, y) ∈ R² : y = 3x + 2}',
      'L₂ = {(x, y) ∈ R² : y = 3x}',
      'Q₁ = {(x, y) ∈ R² : x ≥ 0, y ≥ 0}',
      'C = {(x, y) ∈ R² : x² + y² = 1}',
    ],
    correctIndex: 1,
    explanation:
      'L₂ = {(x, 3x)} passes through the origin (0, 0) and is closed under both vector addition and scalar multiplication. The others omit (0, 0) or fail scalar closure.',
  },
  {
    id: 'q2',
    question: 'Why does testing 10 numerical pairs in a set V NOT prove that V is a vector space?',
    options: [
      'Because NumPy only supports floating-point approximations.',
      'Because axioms must hold for ALL allowed elements and scalars, not just finite examples.',
      'Because vector spaces only apply to polynomials, not numbers.',
      'Because scalar multiplication is optional in R².',
    ],
    correctIndex: 1,
    explanation:
      'Universal axioms (∀ u, v ∈ V, ∀ c ∈ F) require a general algebraic proof. A single counterexample, however, is enough to disprove a vector space.',
  },
  {
    id: 'q3',
    question: 'Which axiom fails immediately for the first quadrant Q₁ = {(x, y) : x ≥ 0, y ≥ 0} with real scalars R?',
    options: [
      'Existence of additive identity (0, 0)',
      'Commutativity of addition',
      'Closure under scalar multiplication (and additive inverse)',
      'Associativity of addition',
    ],
    correctIndex: 2,
    explanation:
      'Taking u = (2, 1) ∈ Q₁ and scalar c = -1 ∈ R yields (-2, -1) ∉ Q₁, violating closure under scalar multiplication and additive inverses.',
  },
  {
    id: 'q4',
    question: 'In a vector space over R, what is the role of the field F = R?',
    options: [
      'It supplies the scalars used to stretch, shrink, or reverse vectors.',
      'It restricts vectors to have integer coordinates only.',
      'It represents the cross product of two 3D vectors.',
      'It is always equal to the zero vector.',
    ],
    correctIndex: 0,
    explanation:
      'A field provides the scalar numbers (such as real numbers R) and their standard arithmetic operations for scalar multiplication.',
  },
];
