import type { Exercise } from '../types/mathplay';

/**
 * Area 2 – Shifting Functions / Bereich 2 – Verschiebung von Funktionen
 * 9 Exercises (6× Graph Matching [1 pt] + 3× Drag & Drop [2 pts]) = 12 pts
 * Removed previous #9 (Scheitelpunkte ablesen), #10, #11, #13, #14.
 */
export const shiftingExercises: Exercise[] = [
  // ============================================================================
  // GRAPH MATCHING (6 Exercises · 1 pt each)
  // ============================================================================
  {
    id: 'sh-gm-l-1',
    moduleId: 'shifting',
    type: 'graph-matching',
    title: {
      en: 'Shifted Parabola I',
      de: 'Verschobene Parabel I',
    },
    prompt: {
      en: 'Select the green graph that shows the shift of $f(x) = x^2$ (dashed):',
      de: 'Wähle den Graphen (grün), der die Verschiebung von $f(x) = x^2$ (gestrichelt) darstellt:',
    },
    targetLatex: 'g(x) = x^2 - 3',
    graphs: [
      { id: 'g1', referenceSpec: { kind: 'quadratic', a: 1, h: 0, k: 0 }, spec: { kind: 'quadratic', a: 1, h: 0, k: 3 }, boundingBox: [-5, 6, 5, -5] },
      { id: 'g2', referenceSpec: { kind: 'quadratic', a: 1, h: 0, k: 0 }, spec: { kind: 'quadratic', a: 1, h: 3, k: 0 }, boundingBox: [-5, 6, 5, -5] },
      { id: 'g3', referenceSpec: { kind: 'quadratic', a: 1, h: 0, k: 0 }, spec: { kind: 'quadratic', a: 1, h: 0, k: -3 }, boundingBox: [-5, 6, 5, -5] },
      { id: 'g4', referenceSpec: { kind: 'quadratic', a: 1, h: 0, k: 0 }, spec: { kind: 'quadratic', a: 1, h: -3, k: 0 }, boundingBox: [-5, 6, 5, -5] },
    ],
    correctGraphId: 'g3',
    hint: {
      en: 'Is the $-3$ applied outside or inside the square? Recall whether $f(x) - a$ shifts vertically or horizontally.',
      de: 'Steht das $-3$ außerhalb oder innerhalb des Quadrats? Überlege, ob $f(x) - a$ vertikal oder horizontal verschiebt.',
    },
    explanation: {
      en: 'In $g(x) = x^2 - 3$, every y-value decreases by $3$, moving the vertex vertically from $(0|0)$ down to $(0|-3)$.',
      de: 'Bei $g(x) = x^2 - 3$ wird der Scheitelpunkt von $(0|0)$ senkrecht um $3$ Einheiten nach unten auf $(0|-3)$ verschoben.',
    },
  },
  {
    id: 'sh-gm-l-2',
    moduleId: 'shifting',
    type: 'graph-matching',
    title: {
      en: 'Shifted Absolute Value Function',
      de: 'Verschobene Betragsfunktion',
    },
    prompt: {
      en: 'Match the shifted absolute value function to the correct graph:',
      de: 'Ordne die verschobene Betragsfunktion dem richtigen Graphen zu:',
    },
    targetLatex: 'g(x) = |x - 2|',
    graphs: [
      { id: 'g1', referenceSpec: { kind: 'abs', a: 1, h: 0, k: 0 }, spec: { kind: 'abs', a: 1, h: 2, k: 0 }, boundingBox: [-5, 5, 5, -3] },
      { id: 'g2', referenceSpec: { kind: 'abs', a: 1, h: 0, k: 0 }, spec: { kind: 'abs', a: 1, h: -2, k: 0 }, boundingBox: [-5, 5, 5, -3] },
      { id: 'g3', referenceSpec: { kind: 'abs', a: 1, h: 0, k: 0 }, spec: { kind: 'abs', a: 1, h: 0, k: -2 }, boundingBox: [-5, 5, 5, -3] },
      { id: 'g4', referenceSpec: { kind: 'abs', a: 1, h: 0, k: 0 }, spec: { kind: 'abs', a: 1, h: 0, k: 2 }, boundingBox: [-5, 5, 5, -3] },
    ],
    correctGraphId: 'g1',
    hint: {
      en: 'Find which value of $x$ makes the expression inside the absolute value bars equal to $0$.',
      de: 'Prüfe, für welchen $x$-Wert der Ausdruck innerhalb der Betragsstriche gleich $0$ wird.',
    },
    explanation: {
      en: '$|x - 2|$ reaches $0$ where $x - 2 = 0$, placing its corner at $(2|0)$ — shifted $2$ units to the right.',
      de: '$|x - 2|$ hat seinen Knickpunkt dort, wo $x - 2 = 0$, also bei $(2|0)$ — verschoben um $2$ nach rechts.',
    },
  },
  {
    id: 'sh-gm-l-3',
    moduleId: 'shifting',
    type: 'graph-matching',
    title: {
      en: 'Shifted Parabola II',
      de: 'Verschobene Parabel II',
    },
    prompt: {
      en: 'Which graph shows this shifted version of $f(x) = x^2$?',
      de: 'Welcher Graph zeigt diese verschobene Form von $f(x) = x^2$?',
    },
    targetLatex: 'g(x) = (x + 2)^2',
    graphs: [
      { id: 'g1', referenceSpec: { kind: 'quadratic', a: 1, h: 0, k: 0 }, spec: { kind: 'quadratic', a: 1, h: 2, k: 0 }, boundingBox: [-5, 6, 5, -2] },
      { id: 'g2', referenceSpec: { kind: 'quadratic', a: 1, h: 0, k: 0 }, spec: { kind: 'quadratic', a: 1, h: -2, k: 0 }, boundingBox: [-5, 6, 5, -2] },
      { id: 'g3', referenceSpec: { kind: 'quadratic', a: 1, h: 0, k: 0 }, spec: { kind: 'quadratic', a: 1, h: 0, k: 2 }, boundingBox: [-5, 6, 5, -2] },
      { id: 'g4', referenceSpec: { kind: 'quadratic', a: 1, h: 0, k: 0 }, spec: { kind: 'quadratic', a: 1, h: -2, k: 2 }, boundingBox: [-5, 6, 5, -2] },
    ],
    correctGraphId: 'g2',
    hint: {
      en: 'Watch the sign inside the parentheses: for which $x$ does $(x + 2)^2$ equal $0$?',
      de: 'Achte auf das Vorzeichen in der Klammer: Für welches $x$ gilt $(x + 2)^2 = 0$?',
    },
    explanation: {
      en: '$f(x + 2) = (x + 2)^2$ shifts the parabola $2$ units to the left, placing the vertex at $(-2|0)$.',
      de: '$f(x + 2) = (x + 2)^2$ verschiebt die Parabel um $2$ Einheiten nach links, sodass der Scheitelpunkt bei $(-2|0)$ liegt.',
    },
  },
  {
    id: 'sh-gm-m-1',
    moduleId: 'shifting',
    type: 'graph-matching',
    title: {
      en: 'Shifted Parabola III',
      de: 'Verschobene Parabel III',
    },
    prompt: {
      en: 'Select the graph matching this transformed parabola:',
      de: 'Wähle den passenden Graphen zur verschobenen Parabel:',
    },
    targetLatex: 'g(x) = (x - 2)^2 + 1',
    graphs: [
      { id: 'g1', referenceSpec: { kind: 'quadratic', a: 1, h: 0, k: 0 }, spec: { kind: 'quadratic', a: 1, h: -2, k: 1 }, boundingBox: [-5, 6, 6, -3] },
      { id: 'g2', referenceSpec: { kind: 'quadratic', a: 1, h: 0, k: 0 }, spec: { kind: 'quadratic', a: 1, h: 2, k: -1 }, boundingBox: [-5, 6, 6, -3] },
      { id: 'g3', referenceSpec: { kind: 'quadratic', a: 1, h: 0, k: 0 }, spec: { kind: 'quadratic', a: 1, h: 2, k: 1 }, boundingBox: [-5, 6, 6, -3] },
      { id: 'g4', referenceSpec: { kind: 'quadratic', a: 1, h: 0, k: 0 }, spec: { kind: 'quadratic', a: 1, h: 1, k: 2 }, boundingBox: [-5, 6, 6, -3] },
    ],
    correctGraphId: 'g3',
    hint: {
      en: 'Separate the two shifts: the number inside the parentheses moves left/right, and the number outside moves up/down.',
      de: 'Trenne beide Verschiebungen: Die Zahl in der Klammer wirkt horizontal, die Zahl dahinter vertikal.',
    },
    explanation: {
      en: '$(x - 2)^2 + 1$ shifts the parabola $2$ units right and $1$ unit up, moving the vertex to $(2|1)$.',
      de: '$(x - 2)^2 + 1$ verschiebt die Normalparabel um $2$ Einheiten nach rechts und $1$ Einheit nach oben; der Scheitelpunkt liegt bei $(2|1)$.',
    },
  },
  {
    id: 'sh-gm-m-3',
    moduleId: 'shifting',
    type: 'graph-matching',
    title: {
      en: 'Shifted Square Root Function',
      de: 'Verschobene Wurzelfunktion',
    },
    prompt: {
      en: 'Match this shifted square root function to the corresponding graph:',
      de: 'Ordne diese verschobene Wurzelfunktion dem passenden Graphen zu:',
    },
    targetLatex: 'g(x) = \\sqrt{x + 2} + 1',
    graphs: [
      { id: 'g1', referenceSpec: { kind: 'sqrt', a: 1, h: 0, k: 0, dir: 1 }, spec: { kind: 'sqrt', a: 1, h: 2, k: 1, dir: 1 }, boundingBox: [-4, 5, 6, -2] },
      { id: 'g2', referenceSpec: { kind: 'sqrt', a: 1, h: 0, k: 0, dir: 1 }, spec: { kind: 'sqrt', a: 1, h: -2, k: -1, dir: 1 }, boundingBox: [-4, 5, 6, -2] },
      { id: 'g3', referenceSpec: { kind: 'sqrt', a: 1, h: 0, k: 0, dir: 1 }, spec: { kind: 'sqrt', a: 1, h: -2, k: 1, dir: 1 }, boundingBox: [-4, 5, 6, -2] },
      { id: 'g4', referenceSpec: { kind: 'sqrt', a: 1, h: 0, k: 0, dir: 1 }, spec: { kind: 'sqrt', a: 1, h: -1, k: 2, dir: 1 }, boundingBox: [-4, 5, 6, -2] },
    ],
    correctGraphId: 'g3',
    hint: {
      en: 'Check where the expression under the root becomes $0$ ($x + 2 = 0$), and then add the vertical shift outside the root.',
      de: 'Bestimme zuerst, ab welchem $x$ der Ausdruck unter der Wurzel nicht negativ ist ($x + 2 \\ge 0$), und beachte dann die Verschiebung außen.',
    },
    explanation: {
      en: 'The radicand $x + 2 \\ge 0$ starts at $x = -2$, and $+1$ lifts the starting point to $(-2|1)$.',
      de: 'Der Radikand $x + 2 \\ge 0$ startet bei $x = -2$, und $+1$ hebt den Startpunkt auf $(-2|1)$ an.',
    },
  },
  {
    id: 'sh-gm-s-2',
    moduleId: 'shifting',
    type: 'graph-matching',
    title: {
      en: 'Shifted Hyperbola',
      de: 'Verschobene Hyperbel',
    },
    prompt: {
      en: 'Match this shifted rational function to its graph:',
      de: 'Ordne diese verschobene gebrochen-rationale Funktion zu:',
    },
    targetLatex: 'g(x) = \\dfrac{1}{x + 2} - 1',
    graphs: [
      { id: 'g1', referenceSpec: { kind: 'reciprocal', a: 1, h: 0, k: 0 }, spec: { kind: 'reciprocal', a: 1, h: 2, k: -1 }, boundingBox: [-6, 5, 5, -5] },
      { id: 'g2', referenceSpec: { kind: 'reciprocal', a: 1, h: 0, k: 0 }, spec: { kind: 'reciprocal', a: 1, h: -2, k: -1 }, boundingBox: [-6, 5, 5, -5] },
      { id: 'g3', referenceSpec: { kind: 'reciprocal', a: 1, h: 0, k: 0 }, spec: { kind: 'reciprocal', a: 1, h: -2, k: 1 }, boundingBox: [-6, 5, 5, -5] },
      { id: 'g4', referenceSpec: { kind: 'reciprocal', a: 1, h: 0, k: 0 }, spec: { kind: 'reciprocal', a: 1, h: -1, k: -2 }, boundingBox: [-6, 5, 5, -5] },
    ],
    correctGraphId: 'g2',
    hint: {
      en: 'Locate the vertical asymptote (where the denominator is $0$) and the horizontal asymptote (the constant term subtracted outside).',
      de: 'Suche die senkrechte Asymptote (Nullstelle des Nenners) und die waagerechte Asymptote (Konstante außerhalb des Bruchs).',
    },
    explanation: {
      en: 'The vertical asymptote moves to $x = -2$ ($2$ left) and the horizontal asymptote moves to $y = -1$ ($1$ down).',
      de: 'Die Polstelle verschiebt sich nach $x = -2$ ($2$ nach links) und die waagerechte Asymptote nach $y = -1$ ($1$ nach unten).',
    },
  },

  // ============================================================================
  // DRAG & DROP (3 Exercises · 2 pts each)
  // ============================================================================
  {
    id: 'sh-dd-l-1',
    moduleId: 'shifting',
    type: 'drag-and-drop',
    title: {
      en: 'The Four Basic Shifting Rules',
      de: 'Die vier Grundregeln der Verschiebung',
    },
    prompt: {
      en: 'Match each general shifting rule (with $a > 0$) to the corresponding direction.',
      de: 'Ordne jede allgemeine Verschiebungsregel (mit $a > 0$) der richtigen Richtung zu.',
    },
    items: [
      { id: 'up', label: { en: 'Shift upward', de: 'Verschiebung nach oben' } },
      { id: 'down', label: { en: 'Shift downward', de: 'Verschiebung nach unten' } },
      { id: 'right', label: { en: 'Shift to the right', de: 'Verschiebung nach rechts' } },
      { id: 'left', label: { en: 'Shift to the left', de: 'Verschiebung nach links' } },
    ],
    targets: [
      { id: 't1', latex: 'g(x) = f(x) + a', correctItemId: 'up' },
      { id: 't2', latex: 'g(x) = f(x) - a', correctItemId: 'down' },
      { id: 't3', latex: 'g(x) = f(x - a)', correctItemId: 'right' },
      { id: 't4', latex: 'g(x) = f(x + a)', correctItemId: 'left' },
    ],
    hint: {
      en: 'Changes outside $f(x)$ move the graph vertically in the direction of the sign; changes inside $f(\\cdot)$ act horizontally in the opposite sign direction.',
      de: 'Änderungen außerhalb von $f(x)$ verschieben vertikal in Richtung des Vorzeichens; Änderungen im Argument $x$ wirken horizontal entgegen dem Vorzeichen.',
    },
    explanation: {
      en: 'Outside changes ($\\pm a$) shift vertically with the sign; inside changes ($x \\mp a$) shift horizontally opposite to the sign.',
      de: 'Änderungen außen ($\\pm a$) verschieben vertikal in Richtung des Vorzeichens; Änderungen innen im Argument ($x \\mp a$) verschieben horizontal entgegen dem Vorzeichen.',
    },
  },
  {
    id: 'sh-dd-l-2',
    moduleId: 'shifting',
    type: 'drag-and-drop',
    title: {
      en: 'Match Shifted Parabola Equations',
      de: 'Verschobene Parabelgleichungen zuordnen',
    },
    prompt: {
      en: 'Drag each parabola equation onto the matching shifted graph.',
      de: 'Ziehe jede Parabelgleichung auf den passenden verschobenen Graphen.',
    },
    items: [
      { id: 'p_up', latex: 'g(x) = x^2 + 2' },
      { id: 'p_right', latex: 'g(x) = (x - 2)^2' },
      { id: 'p_left', latex: 'g(x) = (x + 2)^2' },
    ],
    targets: [
      {
        id: 't1',
        graph: { id: 'sd-l2-1', referenceSpec: { kind: 'quadratic', a: 1, h: 0, k: 0 }, spec: { kind: 'quadratic', a: 1, h: 2, k: 0 }, boundingBox: [-5, 6, 5, -2] },
        correctItemId: 'p_right',
      },
      {
        id: 't2',
        graph: { id: 'sd-l2-2', referenceSpec: { kind: 'quadratic', a: 1, h: 0, k: 0 }, spec: { kind: 'quadratic', a: 1, h: 0, k: 2 }, boundingBox: [-5, 6, 5, -2] },
        correctItemId: 'p_up',
      },
      {
        id: 't3',
        graph: { id: 'sd-l2-3', referenceSpec: { kind: 'quadratic', a: 1, h: 0, k: 0 }, spec: { kind: 'quadratic', a: 1, h: -2, k: 0 }, boundingBox: [-5, 6, 5, -2] },
        correctItemId: 'p_left',
      },
    ],
    hint: {
      en: 'Compare the vertex of each green parabola with the dashed reference $f(x) = x^2$ and check whether the shift is vertical or horizontal.',
      de: 'Vergleiche den Scheitelpunkt jeder grünen Parabel mit der gestrichelten Normalparabel $f(x) = x^2$ und prüfe die Verschiebungsrichtung.',
    },
    explanation: {
      en: 'Comparing vertex positions: $(2|0)$ belongs to $(x-2)^2$, $(0|2)$ to $x^2+2$, and $(-2|0)$ to $(x+2)^2$.',
      de: 'Vergleiche jeweils die Lage des Scheitelpunkts: $(2|0)$ gehört zu $(x-2)^2$, $(0|2)$ zu $x^2+2$ und $(-2|0)$ zu $(x+2)^2$.',
    },
  },
  {
    id: 'sh-dd-m-2',
    moduleId: 'shifting',
    type: 'drag-and-drop',
    title: {
      en: 'Label Shifted Absolute Value Graphs',
      de: 'Betragsgraphen richtig beschriften',
    },
    prompt: {
      en: 'Drag the matching equation onto each shifted absolute value graph.',
      de: 'Ziehe die passende Gleichung auf jeden verschobenen Betragsgraphen.',
    },
    items: [
      { id: 'a1', latex: '|x - 2| + 1' },
      { id: 'a2', latex: '|x + 2| - 1' },
      { id: 'a3', latex: '|x - 1| - 2' },
    ],
    targets: [
      {
        id: 't1',
        graph: { id: 'sd-m2-1', referenceSpec: { kind: 'abs', a: 1, h: 0, k: 0 }, spec: { kind: 'abs', a: 1, h: -2, k: -1 }, boundingBox: [-5, 5, 5, -4] },
        correctItemId: 'a2',
      },
      {
        id: 't2',
        graph: { id: 'sd-m2-2', referenceSpec: { kind: 'abs', a: 1, h: 0, k: 0 }, spec: { kind: 'abs', a: 1, h: 2, k: 1 }, boundingBox: [-5, 5, 5, -4] },
        correctItemId: 'a1',
      },
      {
        id: 't3',
        graph: { id: 'sd-m2-3', referenceSpec: { kind: 'abs', a: 1, h: 0, k: 0 }, spec: { kind: 'abs', a: 1, h: 1, k: -2 }, boundingBox: [-5, 5, 5, -4] },
        correctItemId: 'a3',
      },
    ],
    hint: {
      en: 'Read the horizontal and vertical shift of each V-corner from the origin, remembering the sign flip inside $|x - h|$.',
      de: 'Lies die horizontale und vertikale Verschiebung jedes Knickpunkts vom Ursprung ab und beachte das umgekehrte Vorzeichen innerhalb von $|x - h|$.',
    },
    explanation: {
      en: 'Reading the corner $(h|k)$ and substituting into $|x - h| + k$ yields $(-2|-1)$, $(2|1)$, and $(1|-2)$.',
      de: 'Lies die Koordinaten des Knickpunkts $(h|k)$ ab und setze in $|x - h| + k$ ein: $(-2|-1)$, $(2|1)$ und $(1|-2)$.',
    },
  },
];
