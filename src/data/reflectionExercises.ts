import type { Exercise } from '../types/mathplay';

/**
 * Area 3 – Reflecting Functions / Bereich 3 – Spiegelung von Funktionen
 * 9 Exercises (4× Graph Matching [1 pt] + 5× Graph Drawing [2 pts]) = 14 pts
 */
export const reflectionExercises: Exercise[] = [
  // ============================================================================
  // GRAPH MATCHING (4 Exercises · 1 pt each)
  // ============================================================================
  {
    id: 'rf-gm-l-1',
    moduleId: 'reflection',
    type: 'graph-matching',
    title: {
      en: 'Reflected Absolute Value Function',
      de: 'Gespiegelte Betragsfunktion',
    },
    prompt: {
      en: 'Select the purple graph that belongs to this reflection of $f(x) = |x|$ (dashed):',
      de: 'Wähle den Graphen (violett), der zu dieser Spiegelung von $f(x) = |x|$ (gestrichelt) gehört:',
    },
    targetLatex: 'g(x) = -|x|',
    graphs: [
      { id: 'g1', referenceSpec: { kind: 'abs', a: 1, h: 0, k: 0 }, spec: { kind: 'abs', a: 1, h: 0, k: -2 }, boundingBox: [-5, 5, 5, -5] },
      { id: 'g2', referenceSpec: { kind: 'abs', a: 1, h: 0, k: 0 }, spec: { kind: 'abs', a: -1, h: 0, k: 0 }, boundingBox: [-5, 5, 5, -5] },
      { id: 'g3', referenceSpec: { kind: 'abs', a: 1, h: 0, k: 0 }, spec: { kind: 'quadratic', a: -1, h: 0, k: 0 }, boundingBox: [-5, 5, 5, -5] },
      { id: 'g4', referenceSpec: { kind: 'abs', a: 1, h: 0, k: 0 }, spec: { kind: 'abs', a: -1, h: 0, k: 2 }, boundingBox: [-5, 5, 5, -5] },
    ],
    correctGraphId: 'g2',
    hint: {
      en: 'When reflecting across the x-axis, every point $(x|y)$ maps to $(x|-y)$. Does the shape stay V-shaped, and where does the corner remain?',
      de: 'Bei einer Spiegelung an der x-Achse wird jeder Punkt $(x|y)$ auf $(x|-y)$ abgebildet. Bleibt die V-Form erhalten, und wo liegt der Knickpunkt?',
    },
    explanation: {
      en: 'Reflecting across the x-axis flips the V-shape downward while keeping its sharp corner fixed at the origin $(0|0)$.',
      de: 'Die Spiegelung an der x-Achse klappt die V-Form nach unten zu einem umgedrehten V mit Spitze im Ursprung $(0|0)$.',
    },
  },
  {
    id: 'rf-gm-l-2',
    moduleId: 'reflection',
    type: 'graph-matching',
    title: {
      en: 'Reflected Square Root Function I',
      de: 'Gespiegelte Wurzelfunktion I',
    },
    prompt: {
      en: 'Which graph belongs to this reflection of $f(x) = \\sqrt{x}$ (dashed)?',
      de: 'Welcher Graph gehört zu dieser Spiegelung von $f(x) = \\sqrt{x}$ (gestrichelt)?',
    },
    targetLatex: 'g(x) = -\\sqrt{x}',
    graphs: [
      { id: 'g1', referenceSpec: { kind: 'sqrt', a: 1, h: 0, k: 0, dir: 1 }, spec: { kind: 'sqrt', a: 1, h: 0, k: 0, dir: -1 }, boundingBox: [-5, 4, 6, -4] },
      { id: 'g2', referenceSpec: { kind: 'sqrt', a: 1, h: 0, k: 0, dir: 1 }, spec: { kind: 'sqrt', a: -1, h: 0, k: 0, dir: -1 }, boundingBox: [-5, 4, 6, -4] },
      { id: 'g3', referenceSpec: { kind: 'sqrt', a: 1, h: 0, k: 0, dir: 1 }, spec: { kind: 'sqrt', a: -1, h: 0, k: 0, dir: 1 }, boundingBox: [-5, 4, 6, -4] },
      { id: 'g4', referenceSpec: { kind: 'sqrt', a: 1, h: 0, k: 0, dir: 1 }, spec: { kind: 'sqrt', a: 1, h: 0, k: -2, dir: 1 }, boundingBox: [-5, 4, 6, -4] },
    ],
    correctGraphId: 'g3',
    hint: {
      en: 'Check which $x$-values are still allowed under the root, and whether the y-values become positive or negative.',
      de: 'Prüfe, welche $x$-Werte weiterhin unter der Wurzel erlaubt sind und welches Vorzeichen die y-Werte erhalten.',
    },
    explanation: {
      en: 'For $g(x) = -\\sqrt{x}$, the domain $x \\ge 0$ stays unchanged while all y-values flip sign into the 4th quadrant.',
      de: 'Bei $g(x) = -\\sqrt{x}$ bleibt der Definitionsbereich $x \\ge 0$ unverändert, aber alle y-Werte werden negativ (4. Quadrant).',
    },
  },
  {
    id: 'rf-gm-l-3',
    moduleId: 'reflection',
    type: 'graph-matching',
    title: {
      en: 'Reflected Square Root Function II',
      de: 'Gespiegelte Wurzelfunktion II',
    },
    prompt: {
      en: 'Which graph belongs to this reflection of $f(x) = \\sqrt{x}$ (dashed)?',
      de: 'Welcher Graph gehört zu dieser Spiegelung von $f(x) = \\sqrt{x}$ (gestrichelt)?',
    },
    targetLatex: 'g(x) = \\sqrt{-x}',
    graphs: [
      { id: 'g1', referenceSpec: { kind: 'sqrt', a: 1, h: 0, k: 0, dir: 1 }, spec: { kind: 'sqrt', a: 1, h: 0, k: 0, dir: -1 }, boundingBox: [-6, 4, 6, -4] },
      { id: 'g2', referenceSpec: { kind: 'sqrt', a: 1, h: 0, k: 0, dir: 1 }, spec: { kind: 'sqrt', a: -1, h: 0, k: 0, dir: 1 }, boundingBox: [-6, 4, 6, -4] },
      { id: 'g3', referenceSpec: { kind: 'sqrt', a: 1, h: 0, k: 0, dir: 1 }, spec: { kind: 'sqrt', a: -1, h: 0, k: 0, dir: -1 }, boundingBox: [-6, 4, 6, -4] },
      { id: 'g4', referenceSpec: { kind: 'sqrt', a: 1, h: 0, k: 0, dir: 1 }, spec: { kind: 'sqrt', a: 1, h: -2, k: 0, dir: 1 }, boundingBox: [-6, 4, 6, -4] },
    ],
    correctGraphId: 'g1',
    hint: {
      en: 'For $\\sqrt{-x}$ to be defined, we need $-x \\ge 0$. Which quadrant has those $x$-values and non-negative $y$-values?',
      de: 'Damit $\\sqrt{-x}$ definiert ist, muss $-x \\ge 0$ gelten. In welchem Quadranten liegen diese $x$-Werte mit nicht-negativen y-Werten?',
    },
    explanation: {
      en: 'Reflecting across the y-axis maps the branch from quadrant I into quadrant II ($x \\le 0, y \\ge 0$).',
      de: 'Die Spiegelung an der y-Achse spiegelt den Ast aus dem 1. Quadranten in den 2. Quadranten ($x \\le 0, y \\ge 0$).',
    },
  },
  {
    id: 'rf-gm-s-1',
    moduleId: 'reflection',
    type: 'graph-matching',
    title: {
      en: 'Reflected Shifted Parabola',
      de: 'Gespiegelte verschobene Parabel',
    },
    prompt: {
      en: 'Which graph belongs to this transformed parabola derived from $f(x) = (x - 2)^2 + 1$ (dashed)?',
      de: 'Welcher Graph gehört zu dieser gespiegelten Parabel, ausgehend von $f(x) = (x - 2)^2 + 1$ (gestrichelt)?',
    },
    targetLatex: 'g(x) = -(x + 2)^2 - 1',
    graphs: [
      { id: 'g1', referenceSpec: { kind: 'quadratic', a: 1, h: 2, k: 1 }, spec: { kind: 'quadratic', a: -1, h: 2, k: -1 }, boundingBox: [-6, 6, 6, -6] },
      { id: 'g2', referenceSpec: { kind: 'quadratic', a: 1, h: 2, k: 1 }, spec: { kind: 'quadratic', a: 1, h: -2, k: 1 }, boundingBox: [-6, 6, 6, -6] },
      { id: 'g3', referenceSpec: { kind: 'quadratic', a: 1, h: 2, k: 1 }, spec: { kind: 'quadratic', a: -1, h: -2, k: -1 }, boundingBox: [-6, 6, 6, -6] },
      { id: 'g4', referenceSpec: { kind: 'quadratic', a: 1, h: 2, k: 1 }, spec: { kind: 'quadratic', a: -1, h: -2, k: 1 }, boundingBox: [-6, 6, 6, -6] },
    ],
    correctGraphId: 'g3',
    hint: {
      en: 'Under point reflection across the origin ($-f(-x)$), BOTH coordinates of every point flip sign, and the opening flips too.',
      de: 'Bei der Punktspiegelung am Ursprung ($-f(-x)$) wechseln BEIDE Koordinaten jedes Punktes ihr Vorzeichen, und die Öffnung kehrt sich um.',
    },
    explanation: {
      en: 'Point reflection through the origin sends the vertex $(2|1)$ to $(-2|-1)$ and flips the parabola to open downward.',
      de: 'Bei Punktspiegelung am Ursprung wandert der Scheitelpunkt $(2|1)$ nach $(-2|-1)$ und die Parabel klappt nach unten um.',
    },
  },

  // ============================================================================
  // GRAPH DRAWING (5 Exercises · 2 pts each)
  // ============================================================================
  {
    id: 'rf-gd-l-1',
    moduleId: 'reflection',
    type: 'graph-drawing',
    title: {
      en: 'Draw a Reflected Parabola',
      de: 'Gespiegelte Parabel zeichnen',
    },
    prompt: {
      en: 'Draw the reflected graph starting from $f(x) = x^2$ (dashed):',
      de: 'Zeichne den gespiegelten Graphen ausgehend von $f(x) = x^2$ (gestrichelt):',
    },
    targetLatex: 'g(x) = -x^2',
    referenceLatex: 'f(x) = x^2',
    drawMode: 'quadratic',
    referenceSpec: { kind: 'quadratic', a: 1, h: 0, k: 0 },
    targetSpec: { kind: 'quadratic', a: -1, h: 0, k: 0 },
    initialPoints: [
      { x: 0, y: 0 },
      { x: 2, y: 4 },
    ],
    pointLabels: [
      { en: 'Vertex S', de: 'Scheitelpunkt S' },
      { en: 'Curve point P', de: 'Kurvenpunkt P' },
    ],
    boundingBox: [-5, 5, 5, -5],
    hint: {
      en: 'Points on the x-axis stay fixed during an x-axis reflection; for any other point $(x|y)$, only the sign of $y$ flips.',
      de: 'Punkte auf der x-Achse bleiben bei der Spiegelung an der x-Achse unverändert; bei allen anderen Punkten $(x|y)$ ändert sich nur das Vorzeichen von $y$.',
    },
    explanation: {
      en: 'Reflecting across the x-axis keeps the vertex $(0|0)$ fixed and maps $(2|4)$ to $(2|-4)$.',
      de: 'Durch die Spiegelung an der x-Achse bleibt der Scheitelpunkt $(0|0)$ fix, und $(2|4)$ wird auf $(2|-4)$ abgebildet.',
    },
  },
  {
    id: 'rf-gd-l-3',
    moduleId: 'reflection',
    type: 'graph-drawing',
    title: {
      en: 'Draw a Reflected Square Root I',
      de: 'Gespiegelte Wurzelfunktion zeichnen I',
    },
    prompt: {
      en: 'Draw the reflected graph starting from $f(x) = \\sqrt{x}$ (dashed):',
      de: 'Zeichne den gespiegelten Graphen ausgehend von $f(x) = \\sqrt{x}$ (gestrichelt):',
    },
    targetLatex: 'g(x) = \\sqrt{-x}',
    referenceLatex: 'f(x) = \\sqrt{x}',
    drawMode: 'sqrt',
    referenceSpec: { kind: 'sqrt', a: 1, h: 0, k: 0, dir: 1 },
    targetSpec: { kind: 'sqrt', a: 1, h: 0, k: 0, dir: -1 },
    initialPoints: [
      { x: 0, y: 0 },
      { x: 4, y: 2 },
    ],
    pointLabels: [
      { en: 'Start point S', de: 'Startpunkt S' },
      { en: 'Curve point P', de: 'Kurvenpunkt P' },
    ],
    boundingBox: [-6, 4, 6, -3],
    hint: {
      en: 'During a y-axis reflection, points on the y-axis stay fixed while every other point $(x|y)$ flips its $x$-coordinate to $(-x|y)$.',
      de: 'Bei der Spiegelung an der y-Achse bleiben Punkte auf der y-Achse fest, während jeder andere Punkt $(x|y)$ sein x-Vorzeichen zu $(-x|y)$ wechselt.',
    },
    explanation: {
      en: 'Reflecting across the y-axis maps $(4|2)$ to $(-4|2)$, placing the branch for $x \\le 0$ in the 2nd quadrant.',
      de: 'Die Spiegelung an der y-Achse spiegelt $(4|2)$ nach $(-4|2)$, sodass der Ast nun für $x \\le 0$ im 2. Quadranten verläuft.',
    },
  },
  {
    id: 'rf-gd-l-4',
    moduleId: 'reflection',
    type: 'graph-drawing',
    title: {
      en: 'Draw a Reflected Line',
      de: 'Gespiegelte Gerade zeichnen',
    },
    prompt: {
      en: 'Draw the reflected graph starting from $f(x) = x + 2$ (dashed):',
      de: 'Zeichne den gespiegelten Graphen ausgehend von $f(x) = x + 2$ (gestrichelt):',
    },
    targetLatex: 'g(x) = f(-x) = -x + 2',
    referenceLatex: 'f(x) = x + 2',
    drawMode: 'linear',
    referenceSpec: { kind: 'linear', m: 1, b: 2 },
    targetSpec: { kind: 'linear', m: -1, b: 2 },
    initialPoints: [
      { x: 0, y: 2 },
      { x: -2, y: 0 },
    ],
    pointLabels: [
      { en: 'Point A', de: 'Punkt A' },
      { en: 'Point B', de: 'Punkt B' },
    ],
    boundingBox: [-5, 5, 5, -5],
    hint: {
      en: 'Which intersection with the coordinate axes stays fixed when reflecting across the y-axis, and where does the x-intercept move?',
      de: 'Welcher Achsenschnittpunkt bleibt bei der Spiegelung an der y-Achse fest, und wohin wandert die Nullstelle?',
    },
    explanation: {
      en: 'For $f(-x) = -x + 2$, the y-intercept $(0|2)$ stays fixed and the x-intercept $(-2|0)$ reflects to $(2|0)$.',
      de: 'Bei $f(-x) = -x + 2$ bleibt $(0|2)$ unverändert und $(-2|0)$ wandert auf $(2|0)$.',
    },
  },
  {
    id: 'rf-gd-m-2',
    moduleId: 'reflection',
    type: 'graph-drawing',
    title: {
      en: 'Draw a Reflected Absolute Value Graph',
      de: 'Gespiegelte Betragsfunktion zeichnen',
    },
    prompt: {
      en: 'Draw the reflected graph starting from $f(x) = |x - 2| + 1$ (dashed):',
      de: 'Zeichne den gespiegelten Graphen ausgehend von $f(x) = |x - 2| + 1$ (gestrichelt):',
    },
    targetLatex: 'g(x) = f(-x) = |x + 2| + 1',
    referenceLatex: 'f(x) = |x - 2| + 1',
    drawMode: 'abs',
    referenceSpec: { kind: 'abs', a: 1, h: 2, k: 1 },
    targetSpec: { kind: 'abs', a: 1, h: -2, k: 1 },
    initialPoints: [
      { x: 2, y: 1 },
      { x: 4, y: 3 },
    ],
    pointLabels: [
      { en: 'Corner S', de: 'Knickpunkt S' },
      { en: 'Curve point P', de: 'Kurvenpunkt P' },
    ],
    boundingBox: [-6, 6, 6, -2],
    hint: {
      en: 'Reflect both the corner S and the second point P across the vertical y-axis: keep each y-coordinate and negate each x-coordinate.',
      de: 'Spiegle sowohl den Knickpunkt S als auch Punkt P an der senkrechten y-Achse: Die y-Werte bleiben gleich, die x-Werte wechseln ihr Vorzeichen.',
    },
    explanation: {
      en: 'Through $f(-x) = |-x - 2| + 1 = |x + 2| + 1$, the corner moves from $(2|1)$ to $(-2|1)$ while keeping its upward V-shape.',
      de: 'Durch $f(-x) = |-x - 2| + 1 = |x + 2| + 1$ wandert der Knickpunkt von $(2|1)$ nach $(-2|1)$, die Öffnung nach oben bleibt erhalten.',
    },
  },
  {
    id: 'rf-gd-m-3',
    moduleId: 'reflection',
    type: 'graph-drawing',
    title: {
      en: 'Draw a Reflected Square Root II',
      de: 'Gespiegelte Wurzelfunktion zeichnen II',
    },
    prompt: {
      en: 'Draw the reflected graph starting from $f(x) = \\sqrt{x}$ (dashed):',
      de: 'Zeichne den gespiegelten Graphen ausgehend von $f(x) = \\sqrt{x}$ (gestrichelt):',
    },
    targetLatex: 'g(x) = -\\sqrt{-x}',
    referenceLatex: 'f(x) = \\sqrt{x}',
    drawMode: 'sqrt',
    referenceSpec: { kind: 'sqrt', a: 1, h: 0, k: 0, dir: 1 },
    targetSpec: { kind: 'sqrt', a: -1, h: 0, k: 0, dir: -1 },
    initialPoints: [
      { x: 0, y: 0 },
      { x: 4, y: 2 },
    ],
    pointLabels: [
      { en: 'Start point S', de: 'Startpunkt S' },
      { en: 'Curve point P', de: 'Kurvenpunkt P' },
    ],
    boundingBox: [-6, 4, 6, -4],
    hint: {
      en: 'Point reflection through the origin maps every point $(x|y)$ to $(-x|-y)$. Which quadrant does the branch move into?',
      de: 'Die Punktspiegelung am Ursprung bildet jeden Punkt $(x|y)$ auf $(-x|-y)$ ab. In welchen Quadranten wandert der Ast?',
    },
    explanation: {
      en: 'Point reflection through the origin maps $(4|2)$ to $(-4|-2)$, so the entire branch lies in the 3rd quadrant.',
      de: 'Die Punktspiegelung am Ursprung bildet $(4|2)$ auf $(-4|-2)$ ab; der gesamte Graph liegt im 3. Quadranten.',
    },
  },
];
