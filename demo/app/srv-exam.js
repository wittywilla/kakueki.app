// Pass marks follow the published JLPT rules: an overall mark out of 180 plus a minimum in each scored section.
const RULES = {
  N5: { total: 80, combined: true }, N4: { total: 90, combined: true },
  N3: { total: 95 }, N2: { total: 90 }, N1: { total: 100 },
};
export const strip = q => { const { answer, explain, ...rest } = q; return rest; };
export function grade(level, questions, answers) {
  const sections = {}, detail = [];
  for (const q of questions) {
    const given = Number.isInteger(answers[q.id]) ? answers[q.id] : null, ok = given === q.answer;
    const s = (sections[q.section] ??= { right: 0, count: 0 }); s.count++; if (ok) s.right++;
    detail.push({ id: q.id, given, answer: q.answer, ok, explain: q.explain });
  }
  // Real scores are scaled statistically; a straight percentage is only a rough stand-in.
  const share = id => (sections[id] ? sections[id].right / sections[id].count : null);
  let estimate = null;
  const l = share('language'), r = share('reading'), a = share('listening'), rule = RULES[level];
  if (l !== null && r !== null && a !== null && questions.length >= 20) {
    const parts = rule.combined
      ? [{ name: 'Language and reading', score: Math.round(120 * (sections.language.right + sections.reading.right) / (sections.language.count + sections.reading.count)), max: 120, min: 38 }, { name: 'Listening', score: Math.round(60 * a), max: 60, min: 19 }]
      : [{ name: 'Language', score: Math.round(60 * l), max: 60, min: 19 }, { name: 'Reading', score: Math.round(60 * r), max: 60, min: 19 }, { name: 'Listening', score: Math.round(60 * a), max: 60, min: 19 }];
    const score = parts.reduce((x, p) => x + p.score, 0);
    estimate = { parts, score, need: rule.total, pass: score >= rule.total && parts.every(p => p.score >= p.min) };
  }
  return { sections, right: detail.filter(d => d.ok).length, count: detail.length, detail, estimate };
}
