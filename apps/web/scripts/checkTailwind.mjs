import { globSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { __unstable__loadDesignSystem } from '@tailwindcss/node';
import ts from 'typescript';

const base = resolve('src/app');
const styles = readFileSync(resolve(base, 'globals.css'), 'utf8');
const design = await __unstable__loadDesignSystem(styles, { base });

for (const path of globSync('src/app/**/*.{ts,tsx}')) {
  const source = ts.createSourceFile(
    path,
    readFileSync(path, 'utf8'),
    ts.ScriptTarget.Latest
  );

  const visit = (node) => {
    if (!ts.isStringLiteralLike(node)) {
      ts.forEachChild(node, visit);
      return;
    }

    const classes = node.text
      .split(/\s+/)
      .filter(
        (token) => token.includes('-') && design.parseCandidate(token).length
      );
    if (!classes.length) return;

    const canonical = design.canonicalizeCandidates(classes, { rem: 16 });
    classes.forEach((token, i) => {
      if (token === canonical[i]) return;

      const { line } = source.getLineAndCharacterOfPosition(
        node.getStart(source)
      );
      console.error(
        `${path}:${line + 1}  Replace ${token} with ${canonical[i]}`
      );
      process.exitCode = 1;
    });
  };

  visit(source);
}
