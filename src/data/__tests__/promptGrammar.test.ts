import test from 'node:test';
import assert from 'node:assert';
import { generatePromptForRun, PROMPT_GRAMMAR } from '../promptGrammar.ts';

test('generatePromptForRun - deterministic output', () => {
  const seed = 'test-seed-123';
  const prompt1 = generatePromptForRun(seed);
  const prompt2 = generatePromptForRun(seed);

  assert.strictEqual(prompt1, prompt2, 'Same seed should produce same output');
  assert.ok(prompt1.startsWith(PROMPT_GRAMMAR.baseStyle), 'Prompt should start with base style');
});

test('generatePromptForRun - different seeds produce different outputs', () => {
  const seed1 = 'seed-A';
  const seed2 = 'seed-B';
  const prompt1 = generatePromptForRun(seed1);
  const prompt2 = generatePromptForRun(seed2);

  assert.notStrictEqual(prompt1, prompt2, 'Different seeds should produce different outputs');
});

test('generatePromptForRun - structure verification', () => {
  const seed = 'random-seed';
  const prompt = generatePromptForRun(seed);

  // Check if components are present
  // Base style + subject + env + palette + atm
  const parts = prompt.split('. ');
  assert.ok(parts.length >= 3, 'Prompt should have at least 3 parts separated by ". "');

  // Verify that the prompt contains one of the subjects
  const subjectFound = PROMPT_GRAMMAR.subjects.some(s => prompt.includes(s));
  assert.ok(subjectFound, 'Prompt should contain a valid subject');

  // Verify that the prompt contains one of the environments
  const envFound = PROMPT_GRAMMAR.environments.some(e => prompt.includes(e));
  assert.ok(envFound, 'Prompt should contain a valid environment');

  // Verify that the prompt contains one of the palettes
  const paletteFound = PROMPT_GRAMMAR.colorPalettes.some(p => prompt.includes(p));
  assert.ok(paletteFound, 'Prompt should contain a valid palette');

  // Verify that the prompt contains one of the atmospheres
  const atmFound = PROMPT_GRAMMAR.atmospheres.some(a => prompt.includes(a));
  assert.ok(atmFound, 'Prompt should contain a valid atmosphere');
});

test('generatePromptForRun - handles empty seed', () => {
  const prompt1 = generatePromptForRun('');
  const prompt2 = generatePromptForRun('');
  assert.strictEqual(prompt1, prompt2);
  assert.ok(prompt1.length > 0);
});
