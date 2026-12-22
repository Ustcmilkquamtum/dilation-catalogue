// Build the offline catalogue with Node, KaTeX 0.16 and PowerShell 7.
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const katex = require(process.env.KATEX_MODULE || 'katex');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const write = (file, contents) => fs.writeFileSync(path.join(__dirname, file), contents);
const fields = {
  'quantum-learning': 'Quantum learning',
  algorithms: 'Quantum algorithms and error correction',
  thermodynamics: 'Quantum thermodynamics',
  shannon: 'Quantum Shannon theory',
  cryptography: 'Quantum cryptography',
  measurement: 'Quantum measurement and interferometry',
  verification: 'Quantum complexity and verification',
  'higher-order': 'Higher-order quantum processes'
};
const headings = ['Where the protocol uses the dilation', 'Cost of supplying the dilation', 'Consequence for the protocol'];
const papers = JSON.parse(read('content/papers.json'));
const paperTemplate = read('templates/paper.html');

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function publication(paper, compact = false) {
  const journal = escapeHtml(compact && paper.shortJournal ? paper.shortJournal : paper.journal);
  const volume = escapeHtml(paper.volume || '');
  const details = escapeHtml(paper.publication);
  if (!volume) return '<i>' + journal + '</i>' + (details.startsWith(',') ? '' : ' ') + details;
  return '<i>' + journal + '</i> ' + (compact ? volume : '<b>' + volume + '</b>') + details;
}

function sourceLocations(paper) {
  if (!paper.sourceVersion) return '';
  const version = escapeHtml(paper.sourceVersion);
  const places = paper.sourcePassages.map(({ file, lines }) =>
    '<li><code>' + escapeHtml(file) + '</code>, ' + (lines.length === 1 ? 'line ' : 'lines ') + lines.join(', ') + '</li>');
  return '<details class="source-locations"><summary>Original TeX locations</summary>'
    + '<a href="https://arxiv.org/src/' + version + '">Source files for arXiv:' + version + '</a><ul>'
    + places.join('') + '</ul></details>';
}

function renderBody(slug, operation = 'dilation') {
  const formulas = [];
  const markdown = read('content/' + slug + '.md').replace(/\$\$([\s\S]*?)\$\$|\$([^$\n]+)\$/g, (_, display, inline) => {
    const block = display !== undefined;
    const html = katex.renderToString((block ? display : inline).trim(), {displayMode: block, output: 'htmlAndMathml', throwOnError: true});
    const token = 'CATALOGUEMATH' + formulas.length + 'END';
    formulas.push({token, html, block});
    return token;
  });
  const parser = spawnSync(process.env.POWERSHELL_EXE || 'pwsh', [
    '-NoProfile', '-NonInteractive', '-Command',
    '[Console]::InputEncoding = [Console]::OutputEncoding = [Text.UTF8Encoding]::new($false); (ConvertFrom-Markdown -InputObject ([Console]::In.ReadToEnd())).Html'
  ], {input: markdown, encoding: 'utf8'});
  if (parser.error) throw parser.error;
  if (parser.status !== 0) throw Error(parser.stderr);
  let article = parser.stdout.trim().replace(/<p>(?=<a href)/g, '<p class="source-ref">');
  for (const {token, html, block} of formulas) {
    const placeholder = block ? '<p>' + token + '</p>' : token;
    if (!article.includes(placeholder)) throw Error(slug + ': missing equation placeholder ' + token);
    article = article.replace(placeholder, () => block ? '<div class="equation">' + html + '</div>' : html);
  }
  const links = [];
  const sections = article.split(/(?=<h2\s)/).filter(Boolean).map((section, index) => {
    const match = section.match(/^<h2 id="([^"]+)">([^<]+)<\/h2>/);
    if (!match || match[2] !== headings[index]?.replace('the dilation', 'the ' + operation)) throw Error(slug + ': unexpected section heading');
    links.push('<a href="#' + match[1] + '">' + match[2] + '</a>');
    for (const sub of section.matchAll(/<h3 id="([^"]+)">([^<]+)<\/h3>/g)) {
      links.push('<a class="subtopic" href="#' + sub[1] + '">' + sub[2] + '</a>');
    }
    return '<section aria-labelledby="' + match[1] + '">' + section.trim() + '</section>';
  });
  if (sections.length !== headings.length) throw Error(slug + ': expected three article sections');
  return {ARTICLE: sections.join('\n'), SECTION_LINKS: links.join('\n')};
}

fs.mkdirSync(path.join(__dirname, 'docs/papers'), {recursive: true});
if (!process.argv.includes('--research-only')) for (const paper of papers) {
  if (!fields[paper.field]) throw Error('Unknown field for ' + paper.slug);
  const reviewLabels = {
    manuscript: 'Author-confirmed application from the Letter and its Supplemental Material.',
    'gpt-assisted': 'I wrote this entry with assistance from GPT. It may contain errors.'
  };
  if (!Object.hasOwn(reviewLabels, paper.review)) throw Error('Missing review information for ' + paper.slug);
  const values = {
    TITLE: escapeHtml(paper.title), PAPER_TITLE: escapeHtml(paper.paper),
    DESCRIPTION: escapeHtml(paper.description || paper.lead), LEAD: escapeHtml(paper.lead),
    AUTHORS: escapeHtml(paper.authors), PAPER_URL: escapeHtml(paper.url || 'https://doi.org/' + paper.doi),
    PUBLICATION: publication(paper), FIELD_ID: paper.field, FIELD: fields[paper.field],
    SOURCE_LOCATIONS: sourceLocations(paper), REVIEW_NOTE: reviewLabels[paper.review],
    CORRECTION_SUBJECT: encodeURIComponent('Dilation Catalogue correction: ' + paper.title),
    ...renderBody(paper.slug, paper.operation)
  };
  const page = paperTemplate.replace(/\{\{([A-Z_]+)\}\}/g, (_, key) => {
    if (!(key in values)) throw Error('Unknown template field ' + key);
    return values[key];
  });
  write('docs/papers/' + paper.slug + '.html', page);
}

function indexEntry(paper) {
  const href = 'papers/' + paper.slug + '.html';
  const featured = paper.slug === 'gilyen-petz' ? ' class="open-entry"' : '';
  const review = paper.review === 'manuscript' ? ' · <span class="confirmed">Author-confirmed</span>' : '';
  return '<article' + featured + '><h3><a href="' + href + '">' + escapeHtml(paper.paper) + '</a></h3>\n'
    + '<p class="citation">' + escapeHtml(paper.shortAuthors) + ' · ' + publication(paper, true) + review + '</p>\n'
    + '<a class="text-link" href="' + href + '">Read catalogue entry <span aria-hidden="true">→</span></a></article>';
}
const fieldLinks = [];
const fieldSections = [];
for (const [id, field] of Object.entries(fields)) {
  const entries = papers.filter(paper => paper.field === id).map(indexEntry);
  fieldLinks.push('<a href="#' + id + '">' + field + ' <span class="field-count">(' + entries.length + ')</span></a>');
  fieldSections.push('<section class="field" id="' + id + '"><h2>' + field + '</h2>\n' + entries.join('\n') + '\n</section>');
}
const pageNumbers = JSON.parse(read('content/accuracy-pages.json'));
function researchTemplate(file) {
  return read(file)
    .replace(/\{\{([A-Z]+)\}\}/g, (slot, key) => {
      if (key === 'FIELDS') return slot;
      if (!Object.hasOwn(pageNumbers, key)) throw Error('No page for ' + key);
      return pageNumbers[key];
    })
    .replace(/\$\$([\s\S]*?)\$\$|\$([^$\n]+)\$/g, (_, block, inline) =>
      katex.renderToString((block ?? inline).trim(), {
        displayMode: block !== undefined, output: 'htmlAndMathml', throwOnError: true
      }));
}
write('docs/accuracy/index.html', researchTemplate('templates/accuracy.html'));
fs.mkdirSync(path.join(__dirname, 'docs/accuracy/concurrent-work'), {recursive: true});
write('docs/accuracy/concurrent-work/index.html', researchTemplate('templates/concurrent-work.html'));
write('docs/index.html', researchTemplate('templates/index.html')
  .replace('{{FIELD_LINKS}}', () => fieldLinks.join('\n'))
  .replace('{{FIELDS}}', () => fieldSections.join('\n')));
