import fs from 'fs';
import path from 'path';

export type ProjectItem = {
  id: string;
  title: string;
  excerpt: string;
  url?: string;
  filePath: string;
};

export function getProjects(): ProjectItem[] {
  const dir = path.join(process.cwd(), '项目');
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => /\.md$/i.test(f));

  return files.map((f) => {
    const filePath = path.join(dir, f);
    const raw = fs.readFileSync(filePath, 'utf-8');
    const clean = raw.replace(/\r/g, '');
    const lines = clean.split('\n').map((l) => l.trim()).filter(Boolean);

    // derive title: first meaningful line that isn't a link or metadata
    let title = path.basename(f, '.md');
    for (const line of lines) {
      if (/链接|Github|GitHUb|演示地址|GitHub|http/i.test(line)) continue;
      const candidate = line.replace(/^#+\s*/, '').replace(/[*_`]/g, '');
      if (candidate.length >= 3) {
        title = candidate;
        break;
      }
    }

    // find first http url in file
    const urlMatch = clean.match(/https?:\/\/[\w\-._~\/?#\[\]@!$&'()*+,;=%\u4e00-\u9fa5]+/i);
    const url = urlMatch ? urlMatch[0] : undefined;

    // excerpt: first non-link meaningful line
    let excerpt = '';
    for (const line of lines) {
      if (/链接|Github|GitHUb|演示地址|GitHub|http/i.test(line)) continue;
      if (line.replace(/^#+\s*/, '').length > 10) { excerpt = line.replace(/^#+\s*/, ''); break; }
    }
    if (!excerpt) excerpt = clean.slice(0, 240).replace(/\s+/g, ' ').trim();

    const id = path.basename(f, '.md');
    return { id, title, excerpt, url, filePath } as ProjectItem;
  });
}

export function getCertificates(): { name: string; url: string }[] {
  const dir = path.join(process.cwd(), '证书');
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => /\.(png|jpe?g|webp|gif)$/i.test(f));
  return files.map((name) => ({ name, url: `/证书/${encodeURIComponent(name)}` }));
}
