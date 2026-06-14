import { rolldown } from 'rolldown';
import os from 'node:os';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Bundle a throwaway ESM entry that re-exports both the problem index and the
// runtime harness (node codecs + comparison) into the OS temp dir. rolldown is
// the same bundler Vite 8 uses, so the @ alias and extensionless TS imports
// resolve exactly as they do in the real build. We then run every interactive
// problem's `solutionCode` through the very same decode → call → encode → compare
// path the in-browser worker uses, so a green run here means a green run there.
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsa-validate-'));
const entry = path.join(tmpDir, 'entry.ts');
fs.writeFileSync(
  entry,
  `export { problems } from ${JSON.stringify(path.join(root, 'src/data/problems/index.ts'))};\n` +
    `export { solutionsByProblem } from ${JSON.stringify(
      path.join(root, 'src/data/solutions/index.ts'),
    )};\n` +
    `export { decodeArg, encodeResult, compareResult, NODE_DEFS } from ${JSON.stringify(
      path.join(root, 'src/lib/harness.ts'),
    )};\n`,
);
const out = path.join(tmpDir, 'bundle.mjs');
const bundle = await rolldown({
  input: entry,
  resolve: { alias: { '@': path.join(root, 'src') } },
});
await bundle.write({ file: out, format: 'esm' });

const { problems, solutionsByProblem, decodeArg, encodeResult, compareResult, NODE_DEFS } =
  await import(pathToFileURL(out).href);

const noop = () => {};
const makeTracer = () => ({
  init: noop, setPointer: noop, removePointer: noop, setWindow: noop,
  clearWindow: noop, highlight: noop, clearHighlight: noop, compare: noop,
  clearCompare: noop, setResult: noop, step: noop,
});

/** Compile a problem's solutionCode into a callable, exactly like the worker. */
function buildFn(code, functionName) {
  const factory = new Function(
    `"use strict";\n${NODE_DEFS}\n${code}\n;return typeof ${functionName} === 'function' ? ${functionName} : undefined;`,
  );
  return factory();
}

/** Decode a test case's args the same way codeWorker does. */
function decodeArgs(p, input) {
  return p.argNames.map((n) => {
    const type = p.argTypes?.[n] ?? 'plain';
    if (type === 'plain') {
      try {
        return structuredClone(input[n]);
      } catch {
        return input[n];
      }
    }
    return decodeArg(input[n], type);
  });
}

let interactive = 0, study = 0, failures = 0, tracerErrors = 0, variants = 0;
const patterns = new Set();

/** Run one solution variant's source through the harness against every test case. */
function checkVariant(p, label, code) {
  let fn;
  try {
    fn = buildFn(code, p.functionName);
  } catch (e) {
    failures++;
    console.log(`FAIL  ${p.patternId}/${p.id} (${label}): syntax error — ${e.message}`);
    return;
  }
  if (typeof fn !== 'function') {
    failures++;
    console.log(`FAIL  ${p.patternId}/${p.id} (${label}): "${p.functionName}" not defined`);
    return;
  }
  variants++;
  for (let i = 0; i < p.testCases.length; i++) {
    const tc = p.testCases[i];
    let actual;
    try {
      actual = encodeResult(fn(...decodeArgs(p, tc.input)), p.returnType);
    } catch (e) {
      failures++;
      console.log(`FAIL  ${p.patternId}/${p.id} (${label}) [case ${i}]: threw ${e.message}`);
      continue;
    }
    if (!compareResult(actual, tc.expected, p.unordered)) {
      failures++;
      console.log(
        `FAIL  ${p.patternId}/${p.id} (${label}) [case ${i}]:\n` +
          `      input=${JSON.stringify(tc.input)}\n` +
          `      expected=${JSON.stringify(tc.expected)}\n` +
          `      got=${JSON.stringify(actual)}`,
      );
    }
  }
}

for (const p of problems) {
  patterns.add(p.patternId);
  if (p.kind === 'study') { study++; continue; }
  interactive++;

  // 1) The reference solutionCode must pass every test case through the harness.
  if (typeof p.solutionCode !== 'string' || !p.solutionCode.trim()) {
    failures++;
    console.log(`FAIL  ${p.patternId}/${p.id}: missing solutionCode`);
    continue;
  }
  let fn;
  try {
    fn = buildFn(p.solutionCode, p.functionName);
  } catch (e) {
    failures++;
    console.log(`FAIL  ${p.patternId}/${p.id}: solutionCode syntax error — ${e.message}`);
    continue;
  }
  if (typeof fn !== 'function') {
    failures++;
    console.log(`FAIL  ${p.patternId}/${p.id}: function "${p.functionName}" not defined by solutionCode`);
    continue;
  }
  for (let i = 0; i < p.testCases.length; i++) {
    const tc = p.testCases[i];
    let actual;
    try {
      actual = encodeResult(fn(...decodeArgs(p, tc.input)), p.returnType);
    } catch (e) {
      failures++;
      console.log(`FAIL  ${p.patternId}/${p.id} [case ${i}]: threw ${e.message}`);
      continue;
    }
    if (!compareResult(actual, tc.expected, p.unordered)) {
      failures++;
      console.log(
        `FAIL  ${p.patternId}/${p.id} [case ${i}]:\n` +
          `      input=${JSON.stringify(tc.input)}\n` +
          `      expected=${JSON.stringify(tc.expected)}\n` +
          `      got=${JSON.stringify(actual)}`,
      );
    }
  }

  // 1b) Every authored solution tier (brute / optimized / …) must also pass.
  for (const variant of solutionsByProblem[p.id] ?? []) {
    checkVariant(p, variant.kind, variant.code);
  }

  // 2) If the problem ships an array tracer + vizInput, that animation must run
  //    and actually emit frames. (Codec-based problems have no tracer — skipped.)
  if (typeof p.solution === 'function' && p.vizInput) {
    let frames = 0;
    const counting = { ...makeTracer(), step: () => { frames++; } };
    try {
      p.solution(structuredClone(p.vizInput), counting);
      if (frames === 0) {
        tracerErrors++;
        console.log(`WARN  ${p.patternId}/${p.id}: vizInput produced 0 animation frames`);
      }
    } catch (e) {
      tracerErrors++;
      console.log(`WARN  ${p.patternId}/${p.id}: vizInput threw ${e.message}`);
    }
  }
}

console.log('\n--- summary ---');
console.log(`patterns referenced: ${patterns.size}`);
console.log(`interactive problems: ${interactive}`);
console.log(`extra solution tiers: ${variants}`);
console.log(`study problems:       ${study}`);
console.log(`total problems:       ${problems.length}`);
console.log(`test-case failures:   ${failures}`);
console.log(`viz/frame warnings:   ${tracerErrors}`);
process.exit(failures > 0 ? 1 : 0);
