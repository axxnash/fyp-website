import { readFile, writeFile, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { projects } from '../src/projects.mjs';
import { art } from '../src/artwork.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const check = '<span class="check-icon" aria-hidden="true"><svg viewBox="0 0 10 10"><path d="m2 5 2 2 4-4"/></svg></span>';
const docIcon = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2h7l4 4v12H5V2Zm7 0v5h4M8 10h5M8 13h5"/></svg>';

for (const project of projects) {
  for (const [field, length] of [['overview', 50], ['approach', 24]]) {
    if (project[field].trim().split(/\s+/).length !== length) throw Error(`${project.name}: ${field} must contain ${length} words.`);
  }
  if (!project.challenge.trim()) throw Error(`${project.name}: challenge text is required.`);
  if (project.features.length !== 3 || project.features.some(item => item.split(/\s+/).length !== 6)) throw Error(`${project.name}: use three six-word capabilities.`);
}

const articles = projects.map(project => `<article class="project-card tone-${project.tone}" id="${project.id}" aria-labelledby="title-${project.id}">
  <figure class="project-visual"><div class="project-stage"><div class="stage-topline"><span class="stage-category">${escape(project.category)}</span><span class="stage-concept">System concept</span></div>${art(project)}<p class="stage-caption">${escape(project.subtitle)}</p></div><figcaption>${escape(project.caption)}</figcaption></figure>
  <div class="project-content"><p class="eyebrow">${escape(project.category)} · Final year project</p><h3 id="title-${project.id}">${escape(project.name)}</h3><p class="project-subtitle">${escape(project.subtitle)}</p><p class="project-overview">${escape(project.overview)}</p><div class="project-details"><div><h4>The challenge</h4><p>${escape(project.challenge)}</p></div><div><h4>Our approach</h4><p>${escape(project.approach)}</p></div></div><ul class="capabilities" aria-label="Project capabilities">${project.features.map(feature => `<li>${check}${escape(feature)}</li>`).join('')}</ul><div class="project-tags" aria-label="Technologies">${project.tags.map(tag => `<span>${escape(tag)}</span>`).join('')}</div><div class="project-bottom"><div class="author"><span class="avatar" aria-hidden="true">${project.initials}</span><div><span class="author-label">Developed by</span><span class="author-name">${escape(project.author)}</span></div></div><button class="brief-button" type="button" data-brief="${project.id}" data-title="${escape(project.fullTitle)}" data-preview="${escape(project.preview)}" data-source="${escape(project.source)}" data-source-label="${escape(project.sourceLabel)}" aria-haspopup="dialog" aria-label="View ${escape(project.name)} project brief">${docIcon}View project brief</button></div></div>
</article>`).join('\n');

const members = projects.map(project => `<div class="team-member"><span class="avatar" aria-hidden="true">${project.initials}</span><div><h3>${escape(project.author)}</h3><p>${escape(project.name)} · ${escape(project.category)}</p></div><a href="#${project.id}" aria-label="Explore ${escape(project.author)}'s project">Explore</a></div>`).join('');
const template = await readFile(root + 'src/template.html', 'utf8');
await writeFile(root + 'dist/index.html', template.replace('{{PROJECTS}}', articles).replace('{{MEMBERS}}', members));
const baseStyles = await readFile(root + 'src/styles.css', 'utf8');
const themeStyles = await readFile(root + 'src/theme.css', 'utf8');
await writeFile(root + 'dist/styles.css', `${baseStyles}\n${themeStyles}`);
await copyFile(root + 'src/app.js', root + 'dist/app.js');
console.log('Built MycoLab. All three projects have 50-word overviews, custom challenge text, 24-word approaches, and three six-word capabilities.');
