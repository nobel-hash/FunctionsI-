import type { Exercise } from '../types/mathplay';

/**
 * Area 1 – Types of Functions / Bereich 1 – Verschiedene Arten von Funktionen
 * 8 Exercises (3× Graph Matching [4 pts] + 5× Graph Drawing [10 pts], mostly degree 2 quadratics) = 14 pts
 */
export const functionExercises: Exercise[] = [
  // ============================================================================
  // GRAPH MATCHING (3 Exercises · 4 pts total)
  // ============================================================================
  {
    id: 'fn-gm-l-1',
    moduleId: 'functions',
    type: 'graph-matching',
    title: {
      en: 'Match the Absolute Value Function',
      de: 'Betragsfunktion zuordnen',
    },
    prompt: {
      en: 'Select the graph that belongs to the absolute value function:',
      de: 'Wähle den Graphen aus, der zur Betragsfunktion gehört:',
    },
    targetLatex: 'f(x) = |x|',
    graphs: [
      { id: 'g1', spec: { kind: 'quadratic', a: 1, h: 0, k: 0 }, boundingBox: [-5, 5, 5, -5] },
      { id: 'g2', spec: { kind: 'abs', a: 1, h: 0, k: 0 }, boundingBox: [-5, 5, 5, -5] },
      { id: 'g3', spec: { kind: 'linear', m: 1, b: 0 }, boundingBox: [-5, 5, 5, -5] },
      { id: 'g4', spec: { kind: 'sgn', a: 1, h: 0, k: 0 }, boundingBox: [-5, 5, 5, -5] },
    ],
    correctGraphId: 'g2',
    hint: {
      en: 'Think about the values of $|x|$ for negative and positive $x$: are they ever negative, and are the branches curved or straight?',
      de: 'Überlege dir die Werte von $|x|$ für negative und positive $x$: Werden sie jemals negativ, und verlaufen die Äste gekrümmt oder geradlinig?',
    },
    explanation: {
      en: 'The graph of $f(x) = |x|$ forms a sharp V-shape with its corner at $(0|0)$ and constant slopes $-1$ for $x < 0$ and $+1$ for $x > 0$.',
      de: 'Der Graph von $f(x) = |x|$ bildet eine charakteristische V-Form mit Knickpunkt im Ursprung $(0|0)$ und Steigung $-1$ für $x < 0$ bzw. $+1$ für $x > 0$.',
    },
  },
  {
    id: 'fn-gm-m-4',
    moduleId: 'functions',
    type: 'graph-matching',
    points: 2,
    title: {
      en: 'Quadratic Function in Standard Form',
      de: 'Quadratische Funktion in Normalform',
    },
    prompt: {
      en: 'Which graph belongs to this quadratic function?',
      de: 'Welcher Graph gehört zu dieser quadratischen Funktion?',
    },
    targetLatex: 'f(x) = x^2 - 2x - 3',
    graphs: [
      { id: 'g1', spec: { kind: 'quadratic', a: 1, h: -1, k: -4 }, boundingBox: [-5, 5, 5, -5] },
      { id: 'g2', spec: { kind: 'quadratic', a: 1, h: 1, k: -4 }, boundingBox: [-5, 5, 5, -5] },
      { id: 'g3', spec: { kind: 'quadratic', a: -1, h: 1, k: 4 }, boundingBox: [-5, 5, 5, -5] },
      { id: 'g4', spec: { kind: 'quadratic', a: 1, h: 2, k: -3 }, boundingBox: [-5, 5, 5, -5] },
    ],
    correctGraphId: 'g2',
    hint: {
      en: 'Check the y-intercept $f(0)$, whether the parabola opens upward or downward, and test a value like $x = 1$ or $x = -1$.',
      de: 'Prüfe den y-Achsenabschnitt $f(0)$, die Öffnungsrichtung der Parabel und teste einen Funktionswert wie $x = 1$ oder $x = -1$.',
    },
    explanation: {
      en: 'Completing the square gives $f(x) = (x - 1)^2 - 4$. The parabola opens upward with vertex $S(1|-4)$ and roots at $x = -1$ and $x = 3$.',
      de: 'Durch quadratische Ergänzung erhält man $f(x) = (x - 1)^2 - 4$. Der Scheitelpunkt liegt bei $S(1|-4)$, die Nullstellen sind $x_1 = -1$ und $x_2 = 3$.',
    },
  },
  {
    id: 'fn-gm-m-2',
    moduleId: 'functions',
    type: 'graph-matching',
    title: {
      en: 'Rational Hyperbola',
      de: 'Gebrochen-rationale Hyperbel',
    },
    prompt: {
      en: 'Which graph belongs to the following rational function?',
      de: 'Welcher Graph gehört zu folgender gebrochen-rationalen Funktion?',
    },
    targetLatex: 'f(x) = \\dfrac{1}{x}',
    graphs: [
      { id: 'g1', spec: { kind: 'reciprocal', a: 1, h: 0, k: 0 }, boundingBox: [-5, 5, 5, -5] },
      { id: 'g2', spec: { kind: 'reciprocal', a: -1, h: 0, k: 0 }, boundingBox: [-5, 5, 5, -5] },
      { id: 'g3', spec: { kind: 'reciprocal', a: 1, h: 2, k: 0 }, boundingBox: [-5, 5, 5, -5] },
      { id: 'g4', spec: { kind: 'cubic', a: 0.5, h: 0, k: 0 }, boundingBox: [-5, 5, 5, -5] },
    ],
    correctGraphId: 'g1',
    hint: {
      en: 'Where is the denominator zero (vertical asymptote), and what is the sign of $\\frac{1}{x}$ when $x > 0$?',
      de: 'Wo wird der Nenner Null (Polstelle), und welches Vorzeichen hat $\\frac{1}{x}$ für $x > 0$?',
    },
    explanation: {
      en: 'For $f(x) = \\frac{1}{x}$, the two branches lie in quadrants I and III, with a vertical asymptote at $x = 0$ and horizontal asymptote $y = 0$.',
      de: 'Für $f(x) = \\frac{1}{x}$ liegen die beiden Hyperbeläste im 1. und 3. Quadranten mit Polstelle bei $x = 0$ und waagerechter Asymptote $y = 0$.',
    },
  },

  // ============================================================================
  // GRAPH DRAWING (5 Exercises · 2 pts each — 4 simple quadratics + 1 abs)
  // ============================================================================
  {
    id: 'fn-gd-q-1',
    moduleId: 'functions',
    type: 'graph-drawing',
    title: {
      en: 'Draw the Standard Parabola',
      de: 'Normalparabel zeichnen',
    },
    prompt: {
      en: 'Construct the graph of the basic quadratic function:',
      de: 'Zeichne den Graphen der quadratischen Grundfunktion:',
    },
    targetLatex: 'f(x) = x^2',
    drawMode: 'quadratic',
    targetSpec: { kind: 'quadratic', a: 1, h: 0, k: 0 },
    initialPoints: [
      { x: 2, y: -2 },
      { x: 3, y: -1 },
    ],
    pointLabels: [
      { en: 'Vertex S', de: 'Scheitelpunkt S' },
      { en: 'Curve point P', de: 'Kurvenpunkt P' },
    ],
    boundingBox: [-6, 6, 6, -6],
    hint: {
      en: 'Find the lowest point (vertex) of $x^2$, then compute $f(x)$ for a convenient integer like $x = 1$ or $x = 2$ to place point P.',
      de: 'Bestimme zuerst den tiefsten Punkt (Scheitelpunkt) von $x^2$ und berechne dann $f(x)$ für einen ganzen Wert wie $x = 1$ oder $x = 2$ für Punkt P.',
    },
    explanation: {
      en: 'The standard parabola $f(x) = x^2$ has its vertex at $(0|0)$ and passes through $(1|1)$, $(-1|1)$, $(2|4)$, and $(-2|4)$.',
      de: 'Die Normalparabel $f(x) = x^2$ hat ihren Scheitelpunkt bei $(0|0)$ und verläuft durch $(1|1)$, $(-1|1)$, $(2|4)$ und $(-2|4)$.',
    },
  },
  {
    id: 'fn-gd-q-2',
    moduleId: 'functions',
    type: 'graph-drawing',
    title: {
      en: 'Draw a Quadratic Function I',
      de: 'Quadratische Funktion zeichnen I',
    },
    prompt: {
      en: 'Draw the graph of this quadratic function:',
      de: 'Zeichne den Graphen dieser quadratischen Funktion:',
    },
    targetLatex: 'f(x) = x^2 + 2',
    drawMode: 'quadratic',
    targetSpec: { kind: 'quadratic', a: 1, h: 0, k: 2 },
    initialPoints: [
      { x: -2, y: -1 },
      { x: -1, y: 0 },
    ],
    pointLabels: [
      { en: 'Vertex S', de: 'Scheitelpunkt S' },
      { en: 'Curve point P', de: 'Kurvenpunkt P' },
    ],
    boundingBox: [-6, 7, 6, -4],
    hint: {
      en: 'How does adding $+2$ change the y-coordinate of the vertex? Then evaluate $f(1)$ or $f(2)$ to check the opening width.',
      de: 'Wie verändert $+2$ die y-Koordinate des Scheitelpunkts? Berechne anschließend $f(1)$ oder $f(2)$ für den zweiten Punkt.',
    },
    explanation: {
      en: 'Adding $2$ moves the vertex vertically to $S(0|2)$ while keeping the standard opening factor $a = 1$, so the curve passes through $(1|3)$ and $(2|6)$.',
      de: 'Durch $+2$ verschiebt sich der Scheitelpunkt auf $S(0|2)$ bei unveränderter Öffnung $a = 1$; der Graph verläuft durch $(1|3)$ und $(2|6)$.',
    },
  },
  {
    id: 'fn-gd-q-3',
    moduleId: 'functions',
    type: 'graph-drawing',
    title: {
      en: 'Draw a Quadratic Function II',
      de: 'Quadratische Funktion zeichnen II',
    },
    prompt: {
      en: 'Construct the graph of this degree-2 function:',
      de: 'Konstruiere den Graphen dieser Funktion 2. Grades:',
    },
    targetLatex: 'f(x) = (x - 2)^2',
    drawMode: 'quadratic',
    targetSpec: { kind: 'quadratic', a: 1, h: 2, k: 0 },
    initialPoints: [
      { x: -1, y: -2 },
      { x: 0, y: -1 },
    ],
    pointLabels: [
      { en: 'Vertex S', de: 'Scheitelpunkt S' },
      { en: 'Curve point P', de: 'Kurvenpunkt P' },
    ],
    boundingBox: [-5, 6, 7, -4],
    hint: {
      en: 'Ask yourself: for which $x$ does $(x - 2)^2$ equal $0$? That gives the vertex. Then test a neighboring $x$-value for P.',
      de: 'Überlege: Für welches $x$ wird $(x - 2)^2$ gleich $0$? Dort liegt der Scheitelpunkt. Teste dann einen benachbarten $x$-Wert für P.',
    },
    explanation: {
      en: 'Since $(x - 2)^2 = 0$ at $x = 2$, the vertex is at $S(2|0)$. With $a = 1$, the parabola passes through $(3|1)$, $(1|1)$, and $(0|4)$.',
      de: 'Da $(x - 2)^2 = 0$ bei $x = 2$ gilt, liegt der Scheitelpunkt bei $S(2|0)$. Mit $a = 1$ verläuft die Parabel durch $(3|1)$, $(1|1)$ und $(0|4)$.',
    },
  },
  {
    id: 'fn-gd-q-4',
    moduleId: 'functions',
    type: 'graph-drawing',
    title: {
      en: 'Draw a Quadratic Function III',
      de: 'Quadratische Funktion zeichnen III',
    },
    prompt: {
      en: 'Draw the graph of this quadratic function:',
      de: 'Zeichne den Graphen dieser quadratischen Funktion:',
    },
    targetLatex: 'f(x) = -x^2 + 3',
    drawMode: 'quadratic',
    targetSpec: { kind: 'quadratic', a: -1, h: 0, k: 3 },
    initialPoints: [
      { x: 0, y: -1 },
      { x: 2, y: 1 },
    ],
    pointLabels: [
      { en: 'Vertex S', de: 'Scheitelpunkt S' },
      { en: 'Curve point P', de: 'Kurvenpunkt P' },
    ],
    boundingBox: [-6, 6, 6, -6],
    hint: {
      en: 'Pay attention to the minus sign in front of $x^2$: is the vertex a minimum or a maximum? Compute $f(0)$ and $f(2)$ to check.',
      de: 'Achte auf das Minuszeichen vor $x^2$: Ist der Scheitelpunkt ein Tief- oder ein Hochpunkt? Berechne zur Kontrolle $f(0)$ und $f(2)$.',
    },
    explanation: {
      en: 'The negative sign opens the parabola downward from its highest point $S(0|3)$. Evaluating gives $f(1) = 2$ and $f(2) = -1$.',
      de: 'Das Minuszeichen öffnet die Parabel nach unten mit Hochpunkt $S(0|3)$. Durch Einsetzen erhält man $f(1) = 2$ und $f(2) = -1$.',
    },
  },
  {
    id: 'fn-gd-l-3',
    moduleId: 'functions',
    type: 'graph-drawing',
    title: {
      en: 'Draw the Absolute Value Function',
      de: 'Betragsfunktion zeichnen',
    },
    prompt: {
      en: 'Draw the graph of the standard absolute value function:',
      de: 'Zeichne den Graphen der Standard-Betragsfunktion:',
    },
    targetLatex: 'f(x) = |x|',
    drawMode: 'abs',
    targetSpec: { kind: 'abs', a: 1, h: 0, k: 0 },
    initialPoints: [
      { x: 1, y: -2 },
      { x: 3, y: 0 },
    ],
    pointLabels: [
      { en: 'Corner S', de: 'Knickpunkt S' },
      { en: 'Curve point P', de: 'Kurvenpunkt P' },
    ],
    boundingBox: [-6, 6, 6, -6],
    hint: {
      en: 'Where does $|x|$ reach its minimum value $0$, and what is $f(x)$ when $x = 2$?',
      de: 'Wo erreicht $|x|$ seinen kleinsten Wert $0$, und welchen Funktionswert erhält man für $x = 2$?',
    },
    explanation: {
      en: 'The absolute value function $f(x) = |x|$ has its corner at $(0|0)$ and runs with slope $\\pm 1$ through $(1|1)$ and $(-1|1)$.',
      de: 'Die Betragsfunktion $f(x) = |x|$ hat ihren Knickpunkt bei $(0|0)$ und verläuft mit Steigung $\\pm 1$ durch $(1|1)$ und $(-1|1)$.',
    },
  },
];
