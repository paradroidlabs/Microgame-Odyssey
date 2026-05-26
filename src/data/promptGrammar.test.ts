import { test } from 'node:test';
import assert from 'node:assert';
import { generatePromptForRun, PROMPT_GRAMMAR } from './promptGrammar.ts';

test('generatePromptForRun determinism', () => {
  const seed = 'ABC1-XY';
  const prompt1 = generatePromptForRun(seed);
  const prompt2 = generatePromptForRun(seed);

  assert.strictEqual(prompt1, prompt2, 'Same seed should produce identical prompts');
});

test('generatePromptForRun variability', () => {
  const prompt1 = generatePromptForRun('SEED1');
  const prompt2 = generatePromptForRun('SEED2');

  assert.notStrictEqual(prompt1, prompt2, 'Different seeds should produce different prompts');
});

test('generatePromptForRun structure and content', () => {
  const seed = 'TEST-01';
  const prompt = generatePromptForRun(seed);

  // Verify base style
  assert.ok(prompt.startsWith(PROMPT_GRAMMAR.baseStyle), 'Prompt should start with base style');

  // Verify it contains one of the subjects
  const hasSubject = PROMPT_GRAMMAR.subjects.some(s => prompt.includes(s));
  assert.ok(hasSubject, 'Prompt should contain a subject from PROMPT_GRAMMAR');

  // Verify it contains one of the environments
  const hasEnv = PROMPT_GRAMMAR.environments.some(e => prompt.includes(e));
  assert.ok(hasEnv, 'Prompt should contain an environment from PROMPT_GRAMMAR');

  // Verify it contains one of the palettes
  const hasPalette = PROMPT_GRAMMAR.colorPalettes.some(p => prompt.includes(p));
  assert.ok(hasPalette, 'Prompt should contain a color palette from PROMPT_GRAMMAR');

  // Verify it contains one of the atmospheres
  const hasAtm = PROMPT_GRAMMAR.atmospheres.some(a => prompt.includes(a));
  assert.ok(hasAtm, 'Prompt should contain an atmosphere from PROMPT_GRAMMAR');

  // Verify overall format
  // ${PROMPT_GRAMMAR.baseStyle} ${subject} ${env}, ${palette}. ${atm}.
  const subjectPattern = `(${PROMPT_GRAMMAR.subjects.map(escapeRegExp).join('|')})`;
  const envPattern = `(${PROMPT_GRAMMAR.environments.map(escapeRegExp).join('|')})`;
  const palettePattern = `(${PROMPT_GRAMMAR.colorPalettes.map(escapeRegExp).join('|')})`;
  const atmPattern = `(${PROMPT_GRAMMAR.atmospheres.map(escapeRegExp).join('|')})`;

  const strictRegex = new RegExp(
    `^${escapeRegExp(PROMPT_GRAMMAR.baseStyle)} ${subjectPattern} ${envPattern}, ${palettePattern}\\. ${atmPattern}\\.$`
  );
  assert.ok(strictRegex.test(prompt), `Prompt "${prompt}" does not match the strict grammar format`);
});

function escapeRegExp(string: string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
