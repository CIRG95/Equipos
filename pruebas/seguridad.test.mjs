import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';

const leer = r => readFileSync(new URL('../' + r, import.meta.url), 'utf8');

for (const pagina of ['index.html', 'terreno/index.html']) {
  test(`${pagina}: política de seguridad con huellas al día`, () => {
    const html = leer(pagina);
    const csp = (html.match(/http-equiv="Content-Security-Policy" content="([^"]*)"/) || [])[1];
    assert.ok(csp, 'falta la política de seguridad (ejecuta construir.sh)');
    assert.match(csp, /object-src 'none'/);
    assert.match(csp, /base-uri 'self'/);
    assert.doesNotMatch(csp.match(/script-src [^;]*/)[0], /'unsafe-inline'|'unsafe-eval'/);
    for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      const h = `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`;
      assert.ok(csp.includes(h), 'un script en línea no está autorizado: vuelve a ejecutar construir.sh');
    }
  });
}

test('.gitignore protege .env y llaves', () => {
  const g = leer('.gitignore');
  for (const x of ['.env', '*.pem', '*.key']) assert.ok(g.includes(x), x);
});

test('el código propio no trae claves ni secretos', () => {
  const patrones = [/AIza[0-9A-Za-z_-]{35}/, /GOCSPX-[A-Za-z0-9_-]{20,}/, /ghp_[A-Za-z0-9]{30,}/, /github_pat_[A-Za-z0-9_]{30,}/, /sk-[A-Za-z0-9]{32,}/, /-----BEGIN [A-Z ]*PRIVATE KEY-----/, /client_secret/i];
  const carpetas = ['app', 'compartido', 'modulos', 'terreno/js', 'herramientas'];
  const recorrer = d => readdirSync(new URL('../' + d, import.meta.url)).flatMap(n => {
    const r = d + '/' + n; return statSync(new URL('../' + r, import.meta.url)).isDirectory() ? recorrer(r) : /\.(js|mjs|html|json|css)$/.test(n) ? [r] : [];
  });
  for (const r of [...carpetas.flatMap(recorrer), 'config.js', 'index.html']) {
    const t = leer(r);
    for (const p of patrones) assert.ok(!p.test(t), `${r} contiene algo parecido a una clave (${p})`);
  }
});
