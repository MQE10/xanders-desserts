// Genera el catálogo leyendo catalogo/<categoria>/<Nombre - precio>.jpg
//  - "Nombre - 25.jpg" / "Nombre - 12,50.jpg" -> con precio;  "Nombre.jpg" -> "Precio por confirmar"
//  - Optimiza la foto a WebP (public/img/productos/<id>.webp)
//  - Extras opcionales en catalogo/detalles.json
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, statSync, rmSync } from 'node:fs';
import { join, parse, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'catalogo');
const outImg = join(root, 'public', 'img', 'productos');
const outTs = join(root, 'src', 'app', 'core', 'data', 'catalog.generated.ts');
const CATEGORIES = ['chocotones', 'postres', 'light'];
const IMG = /\.(jpe?g|png|webp)$/i;
const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const fail = (m) => { console.error(`\n[catalogo] ERROR: ${m}\n`); process.exit(1); };

const detalles = existsSync(join(src, 'detalles.json')) ? JSON.parse(readFileSync(join(src, 'detalles.json'), 'utf8')) : {};
mkdirSync(outImg, { recursive: true });
const products = [];
const ids = new Set();

for (const category of CATEGORIES) {
  const dir = join(src, category);
  if (!existsSync(dir)) continue;
  for (const file of readdirSync(dir).filter((f) => IMG.test(f))) {
    const base = parse(file).name.trim();
    let name = base, price = null;
    const m = /^(.*\S)\s+-\s+(.*)$/.exec(base);
    if (m) {
      name = m[1];
      if (!/^\d+([.,]\d{1,2})?$/.test(m[2].trim())) fail(`Precio inválido en "${category}/${file}". Usa "Nombre - 25.jpg" o "Nombre - 12,50.jpg".`);
      price = Number(m[2].trim().replace(',', '.'));
    }
    const id = slug(name);
    if (!id) fail(`Nombre inválido: "${category}/${file}"`);
    if (ids.has(id)) fail(`Producto repetido: "${name}" (${category}/${file})`);
    ids.add(id);

    const out = join(outImg, `${id}.webp`);
    products.push({ _file: join(dir, file), _out: out, id, name, category, price });
  }
}

for (const p of products) {
  if (!existsSync(p._out) || statSync(p._out).mtimeMs < statSync(p._file).mtimeMs) {
    await sharp(p._file).rotate().resize({ width: 800, withoutEnlargement: true }).webp({ quality: 80 }).toFile(p._out);
  }
}
// borra imágenes de productos que ya no existen
for (const f of readdirSync(outImg)) if (!ids.has(parse(f).name)) rmSync(join(outImg, f));

const final = products.map((p) => {
  const d = detalles[p.id] ?? {};
  const tags = d.etiquetas ?? (p.category === 'chocotones' ? ['navidad', 'por-encargo'] : undefined);
  return {
    _order: d.orden ?? 999,
    id: p.id, name: p.name, category: p.category,
    description: d.descripcion ?? '', price: p.price,
    ...(d.tamano && { size: d.tamano }),
    image: `img/productos/${p.id}.webp`,
    ...(tags && { tags }),
    ...(d.opciones && { options: d.opciones }),
    ...(d.nutricion && { nutrition: d.nutricion }),
    available: d.disponible !== false,
  };
}).sort((a, b) => CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category) || a._order - b._order || a.name.localeCompare(b.name, 'es'))
  .map(({ _order, ...p }) => p);

for (const k of Object.keys(detalles)) if (!k.startsWith('_') && !ids.has(k)) console.warn(`[catalogo] aviso: detalles.json tiene "${k}" sin foto correspondiente`);

writeFileSync(outTs, `// GENERADO por scripts/build-catalog.mjs desde catalogo/. No editar a mano.\nimport { Product } from '../models/product.model';\n\nexport const CATALOG: Product[] = ${JSON.stringify(final, null, 2)};\n`);
console.log(`[catalogo] ${final.length} productos generados`);
