/**
 * Lightweight, zero-dependency math preprocessor for MDX content.
 * Safely transforms $$...$$ (display) and $...$ (inline) expressions into
 * static HTML elements (<span>, <div>, <sup>, <sub>) while escaping all
 * HTML/JSX/MDX expression characters so no script or JSX injection is possible.
 */

const LATEX_SYMBOLS: Record<string, string> = {
  '\\times': '×',
  '\\cdot': '·',
  '\\div': '÷',
  '\\pm': '±',
  '\\mp': '∓',
  '\\leq': '≤',
  '\\le': '≤',
  '\\geq': '≥',
  '\\ge': '≥',
  '\\neq': '≠',
  '\\ne': '≠',
  '\\approx': '≈',
  '\\equiv': '≡',
  '\\sim': '∼',
  '\\propto': '∝',
  '\\to': '→',
  '\\rightarrow': '→',
  '\\leftarrow': '←',
  '\\leftrightarrow': '↔',
  '\\Rightarrow': '⇒',
  '\\Leftarrow': '⇐',
  '\\Leftrightarrow': '⇔',
  '\\sum': '∑',
  '\\prod': '∏',
  '\\int': '∫',
  '\\sqrt': '√',
  '\\infty': '∞',
  '\\in': '∈',
  '\\notin': '∉',
  '\\subset': '⊂',
  '\\subseteq': '⊆',
  '\\supset': '⊃',
  '\\cup': '∪',
  '\\cap': '∩',
  '\\forall': '∀',
  '\\exists': '∃',
  '\\partial': '∂',
  '\\nabla': '∇',
  '\\alpha': 'α',
  '\\beta': 'β',
  '\\gamma': 'γ',
  '\\delta': 'δ',
  '\\epsilon': 'ε',
  '\\varepsilon': 'ε',
  '\\zeta': 'ζ',
  '\\eta': 'η',
  '\\theta': 'θ',
  '\\iota': 'ι',
  '\\kappa': 'κ',
  '\\lambda': 'λ',
  '\\mu': 'μ',
  '\\nu': 'ν',
  '\\xi': 'ξ',
  '\\pi': 'π',
  '\\rho': 'ρ',
  '\\sigma': 'σ',
  '\\tau': 'τ',
  '\\upsilon': 'υ',
  '\\phi': 'φ',
  '\\varphi': 'φ',
  '\\chi': 'χ',
  '\\psi': 'ψ',
  '\\omega': 'ω',
  '\\Gamma': 'Γ',
  '\\Delta': 'Δ',
  '\\Theta': 'Θ',
  '\\Lambda': 'Λ',
  '\\Xi': 'Ξ',
  '\\Pi': 'Π',
  '\\Sigma': 'Σ',
  '\\Phi': 'Φ',
  '\\Psi': 'Ψ',
  '\\Omega': 'Ω',
  '\\ldots': '…',
  '\\cdots': '⋯',
};

const SYMBOL_REGEX = new RegExp(
  Object.keys(LATEX_SYMBOLS)
    .sort((a, b) => b.length - a.length)
    .map((key) => key.replace(/\\/g, '\\\\'))
    .join('|') + '(?![a-zA-Z])',
  'g'
);

function escapeMdxText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/\{/g, '&#123;')
    .replace(/\}/g, '&#125;');
}

function normalizeLatexText(raw: string): string {
  let formatted = raw.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)');
  formatted = formatted.replace(SYMBOL_REGEX, (match) => LATEX_SYMBOLS[match] ?? match);
  formatted = formatted.replace(/\\([{}%$&_])/g, '$1');
  return formatted.trim();
}

function formatMathToSafeHtml(raw: string): string {
  const normalized = normalizeLatexText(raw);
  const scriptRegex = /([_^])(?:\{([^{}]+)\}|([A-Za-z0-9]))/g;
  let lastIndex = 0;
  let result = '';
  let match: RegExpExecArray | null;

  while ((match = scriptRegex.exec(normalized)) !== null) {
    if (match.index > lastIndex) {
      result += escapeMdxText(normalized.slice(lastIndex, match.index));
    }
    const tag = match[1] === '^' ? 'sup' : 'sub';
    const content = escapeMdxText(match[2] ?? match[3] ?? '');
    result += `<${tag}>${content}</${tag}>`;
    lastIndex = scriptRegex.lastIndex;
  }

  if (lastIndex < normalized.length) {
    result += escapeMdxText(normalized.slice(lastIndex));
  }

  return result;
}

function transformTextSegment(segment: string): string {
  const mathRegex =
    /(?<!\\)\$\$([\s\S]+?)(?<!\\)\$\$|(?<!\\)\$(?!\s)((?:\\.|[^$\\\n])+?)(?<!\s|\\)\$(?!\d)/g;

  return segment.replace(mathRegex, (_full, displayExpr?: string, inlineExpr?: string) => {
    if (displayExpr !== undefined) {
      const label = escapeMdxText(displayExpr.trim());
      const html = formatMathToSafeHtml(displayExpr);
      return `<div className="my-4 overflow-x-auto rounded-2xl bg-[#F3EEFF]/80 dark:bg-[#2A2040]/80 px-4 py-3 text-center font-mono text-sm text-[#2E2042] dark:text-[#F5F0FF]" role="math" aria-label="${label}">${html}</div>`;
    }

    if (inlineExpr !== undefined) {
      const label = escapeMdxText(inlineExpr.trim());
      const html = formatMathToSafeHtml(inlineExpr);
      return `<span className="font-mono text-[0.95em] px-1.5 py-0.5 rounded bg-[#F3EEFF]/80 dark:bg-[#2A2040]/80 text-[#2E2042] dark:text-[#F5F0FF]" role="math" aria-label="${label}">${html}</span>`;
    }

    return _full;
  });
}

/**
 * Transforms math expressions in MDX source while leaving fenced code blocks
 * (``` / ~~~) and inline code spans (`...`) untouched.
 */
export function renderMathInMdx(source: string): string {
  const codeAndTextRegex = /(```[\s\S]*?```|~~~[\s\S]*?~~~|`[^`\n]+`)/g;
  const parts = source.split(codeAndTextRegex);

  return parts
    .map((part, index) => {
      // Odd indices are matched fenced/inline code segments
      if (index % 2 === 1) {
        return part;
      }
      return transformTextSegment(part);
    })
    .join('');
}
