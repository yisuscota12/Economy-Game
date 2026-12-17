import { describe, it, expect, beforeAll } from 'vitest';
import { execSync } from 'node:child_process';
import { readFileSync, statSync } from 'node:fs';
import { Script } from 'node:vm';

// Primera fase de la migración: no cambia el juego, solo verifica que el
// ensamblado produce un HTML válido y que su JavaScript se parsea.
describe('ensamblado de imperio.html', () => {
  beforeAll(() => {
    execSync('node build.js', { stdio: 'ignore' });
  });

  it('genera el archivo y respeta el límite de 16 MB del artefacto', () => {
    const size = statSync('imperio.html').size;
    expect(size).toBeGreaterThan(1_000_000);
    expect(size).toBeLessThan(16 * 1024 * 1024);
  });

  it('el JavaScript incrustado se parsea sin errores de sintaxis', () => {
    const html = readFileSync('imperio.html', 'utf8');
    const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    expect(scripts.length).toBeGreaterThan(0);
    for (const src of scripts) {
      expect(() => new Script(src)).not.toThrow();
    }
  });
});
