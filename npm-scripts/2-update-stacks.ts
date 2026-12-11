// Writes static/json/stacks.json for the Stacks page (/stacks) from the
// catalog's books/index.yml: the shelf of books, featured reading, a pool of
// pages for the "From the shelves" card, glossary terms, lists of forum
// topics by tag, news, the Spotlight, and two random cards under it: a
// stand-alone plugin and a distribution action. The Spotlight also goes to
// static/json/spotlight.json, for the install page.
//
// The stand-alone plugins come from static/json/distros.json and
// plugins.json, so in `npm run update` this runs after 1-update-plugins.ts.
//
// Every fetched section is optional: a failure logs a warning and leaves the
// section empty (the page then hides it), because `npm run update` deletes
// static/json first and must not stop here.
//
// Run alone with: npm run update:stacks --catalog=<path or URL of library-catalog>
import { join } from "node:path";
import fs from "node:fs";
import zlib from "node:zlib";
import { XMLParser } from "fast-xml-parser";
import { cleanup, getLibraryCatalog, loadYamlPath } from "./helpers";

const FORUM = "https://forum.qiime2.org";

async function getResponse(url: string) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${url} returned HTTP ${response.status}`);
  }
  return response;
}

async function getJson(url: string) {
  return (await getResponse(url)).json();
}

async function section<T>(name: string, empty: T, fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    console.warn(`stacks: ${name}: ${error}`);
    return empty;
  }
}

function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ------------------------------------------------------------------ glossary

// MyST inline nodes as a small, safe subset of HTML. Links and
// cross-references keep only their text, so the card has a single link.
function inlineHtml(node: any): string {
  const kids = (node.children || []).map(inlineHtml).join("");
  switch (node.type) {
    case "text":
      return escapeHtml(node.value);
    case "inlineCode":
      return `<code>${escapeHtml(node.value)}</code>`;
    case "emphasis":
      return `<em>${kids}</em>`;
    case "strong":
      return `<strong>${kids}</strong>`;
    case "footnoteReference":
    case "html":
    case "comment":
      return "";
    default:
      return kids;
  }
}

function findAll(node: any, type: string, found: any[] = []) {
  if (Array.isArray(node)) {
    node.forEach((child) => findAll(child, type, found));
  } else if (node && typeof node === "object") {
    if (node.type === type) {
      found.push(node);
    }
    Object.values(node).forEach((value) => findAll(value, type, found));
  }
  return found;
}

// Terms with the first paragraph of their definitions, from a MyST glossary
// page's JSON (e.g. https://news.rachis.org/en/latest/glossary.json).
async function glossary(url: string) {
  const page = await getJson(url);
  const base = url.replace(/\.json$/, "/");
  const terms: any[] = [];
  let current: any = null;
  for (const list of findAll(page.mdast, "definitionList")) {
    for (const child of list.children) {
      if (child.type === "definitionTerm") {
        // news.rachis.org appends a "#" self-link to every term
        const term = child.children.map(inlineHtml).join("").replace(/\s*#\s*$/, "").trim();
        current = { term, url: `${base}#${child.html_id}` };
      } else if (child.type === "definitionDescription" && current) {
        // a one-paragraph definition holds its inline nodes directly; a
        // longer one holds paragraphs, lists, admonitions...
        const blocks = child.children.filter((c: any) =>
          ["paragraph", "list", "admonition", "code"].includes(c.type));
        const paragraph = blocks.length
          ? blocks.find((c: any) => c.type === "paragraph")
          : child;
        if (paragraph) {
          terms.push({ ...current, definition: inlineHtml(paragraph).trim() });
        }
        current = null;
      }
    }
  }
  if (!terms.length) {
    throw new Error(`no terms found in ${url}`);
  }
  return terms;
}

// --------------------------------------------------------------------- pages

function keepPage(path: string, { include = [], exclude = [] }: any) {
  const relative = path.replace(/^\//, "");
  const last = relative.split("/").pop()!.replace(/\.html$/, "");
  if (!relative || exclude.includes(last)) {
    return false;
  }
  return include.length === 0 || include.some((prefix: string) => relative.startsWith(prefix));
}

// The search indexes break text around links with blank lines, which leave a
// space inside a parenthesis ("( Liao et al.") once collapsed.
function shorten(text: string, max = 220) {
  const clean = text.replace(/\s+/g, " ").trim()
    .replace(/\(\s+/g, "(").replace(/\s+\)/g, ")");
  if (clean.length <= max) {
    return clean;
  }
  const cut = clean.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

// A MyST book's myst.search.json is fetched once: the "From the shelves" and
// "From the reference" cards both read it.
const searchIndexes = new Map<string, Promise<any[]>>();
function searchRecords(url: string): Promise<any[]> {
  if (!searchIndexes.has(url)) {
    searchIndexes.set(url, getJson(url).then((index) => index.records));
  }
  return searchIndexes.get(url)!;
}

// A search record's text, as [admonition title or null, text]. Records keep
// no markup, but an admonition's title and a figure's caption are chunks of
// their own at the start ("Goal\n\nProduce a ...", "\n\nFigure 1:..."): a
// short capitalized chunk without punctuation is taken for a title, and a
// caption is dropped.
const ADMONITION_TITLE = /^[A-Z][^.:;!?()]{0,58}[A-Za-z0-9]$/;
function recordText(content: string): [string | null, string] {
  let parts = content.split("\n\n");
  if (parts[0].trim() === "") {
    parts = parts.slice(1);
    if (parts.length && /^Figure\s/.test(parts[0])) {
      parts = parts.slice(1);
    }
    return [null, parts.join("\n\n")];
  }
  if (parts.length > 1 && ADMONITION_TITLE.test(parts[0])) {
    return [parts[0], parts.slice(1).join("\n\n")];
  }
  return [null, content];
}

// Pages of a MyST site, from its myst.search.json: each page's title and an
// excerpt, the first text under the title that isn't in an admonition (a
// note at the top of a page, such as "Recently updated"), or else the first
// admonition, labelled with its title ("Goal: Produce a ...").
async function mystPages(book: any) {
  const records = await searchRecords(book.pages.index);
  const pages = new Map<string, any>();
  for (const record of records) {
    if (record.type === "lvl1" && keepPage(record.url, book.pages)) {
      pages.set(record.url, {
        title: record.hierarchy.lvl1,
        url: book.url + record.url.replace(/^\//, "") + "/",
      });
    }
  }
  const admonitions = new Map<string, string>();
  for (const record of records) {
    const page = pages.get(record.url);
    if (!page || page.excerpt || record.type !== "content" || record.hierarchy.lvl2) {
      continue;
    }
    const [title, text] = recordText(record.content);
    if (!text.trim()) {
      continue;
    }
    if (title === null) {
      page.excerpt = shorten(text);
    } else if (!admonitions.has(record.url)) {
      admonitions.set(record.url, `${title}: ${text}`);
    }
  }
  for (const [url, text] of admonitions) {
    const page = pages.get(url)!;
    if (!page.excerpt) {
      page.excerpt = shorten(text);
    }
  }
  return [...pages.values()];
}

// Pages of a Sphinx site, from its objects.inv: the std:doc entries.
async function sphinxPages(book: any) {
  const response = await getResponse(book.pages.index);
  const buffer = Buffer.from(await response.arrayBuffer());
  const marker = buffer.indexOf("compressed using zlib.");
  const start = buffer.indexOf(0x0a, marker) + 1;
  const lines = zlib.inflateSync(buffer.subarray(start)).toString("utf-8").split("\n");
  const pages: any[] = [];
  for (const line of lines) {
    const match = line.match(/^(.+?)\s+std:doc\s+-?\d+\s+(\S+)\s+(.*)$/);
    if (!match) {
      continue;
    }
    const [, name, uri, title] = match;
    if (keepPage(name, book.pages)) {
      pages.push({ title: title === "-" ? name : title, url: book.url + uri });
    }
  }
  return pages;
}

async function bookPages(book: any) {
  const pages = book.pages.index.endsWith(".json")
    ? await mystPages(book)
    : await sphinxPages(book);
  if (!pages.length) {
    throw new Error(`no pages matched in ${book.pages.index}`);
  }
  return pages.map((page) => ({ ...page, book: book.title, color: book.shelf?.color }));
}

// ------------------------------------------------------- stand-alone plugins

function compareEpochs(a: string, b: string) {
  const [x, y] = [a, b].map((epoch) => epoch.split(".").map(Number));
  return x[0] - y[0] || x[1] - y[1];
}

// Catalog plugins that no distribution (qiime2, moshpit, tiny, pathogenome:
// every one in distros.json, not only those with a book) includes in its
// newest release, from the library's distros.json (the plugins of each
// release) and plugins.json (every plugin page), with the date of each one's
// last commit (the home page lists the most recently updated). Plugins without
// a description are left out, since the card would be empty. Plugins are
// matched by repository name alone: an owner can differ between the two
// (q2-boots moved from caporaso-lab to qiime2).
export function standalonePlugins() {
  const read = (file: string) =>
    JSON.parse(fs.readFileSync(`./static/json/${file}`, "utf-8"));
  const distros = read("distros.json");
  const { plugins } = read("plugins.json");
  const newest = new Map<string, string>();
  for (const { name } of distros.distros) {
    const epochs = Object.keys(distros.release_env_files?.[name] || {});
    if (!epochs.length) {
      throw new Error(`distros.json lists no releases of ${name}`);
    }
    newest.set(name, epochs.sort(compareEpochs).at(-1)!);
  }
  const included = new Set(
    distros.plugins
      .filter((plugin: any) => (plugin.distros || [])
        .some(([epoch, distro]: string[]) => newest.get(distro) === epoch))
      .map((plugin: any) => plugin.name),
  );
  const standalone = plugins
    .filter((plugin: any) => !included.has(plugin.name) && plugin.description)
    .map(({ owner, name, description, last_commit }: any) => ({
      owner,
      name,
      description: shorten(description),
      url: `/plugins/${owner}/${name}`,
      date: last_commit?.date || null,
    }));
  if (!standalone.length) {
    throw new Error("no stand-alone plugins found");
  }
  return standalone;
}

// ------------------------------------------------------------------- actions

// The actions on a distribution book's plugin reference pages, from its
// myst.search.json. Each reference page holds an "Actions" table (name, type,
// short description), indexed as one text record, and a heading per action
// ("<plugin> <action>"), indexed with its anchor (#q2-action-<plugin>-<action>).
async function bookActions(book: any) {
  const index = book.pages?.index?.endsWith(".json")
    ? book.pages.index
    : `${book.url}myst.search.json`;
  const records = await searchRecords(index);
  const rows = new Map<string, any>();
  for (const record of records) {
    if (record.type !== "content" || !record.url.endsWith("#actions")
        || !record.content.startsWith("Name\n\nType\n\nShort Description")) {
      continue;
    }
    const cells = record.content.split("\n\n").slice(3);
    if (cells.length % 3) {
      console.warn(`stacks: actions table of ${record.url} has ${cells.length} cells`);
      continue;
    }
    for (let i = 0; i < cells.length; i += 3) {
      rows.set(`${record.hierarchy.lvl1} ${cells[i]}`,
        { type: cells[i + 1], summary: cells[i + 2] });
    }
  }
  // An action's description is the text under its heading, before the first
  // subsection (Citations, Inputs, ...); the table's summary stands in for it.
  const descriptions = new Map<string, string>();
  for (const record of records) {
    if (record.type === "content" && record.url.includes("#q2-action-")
        && !record.hierarchy.lvl3 && record.content) {
      descriptions.set(record.url, record.content);
    }
  }
  const actions: any[] = [];
  for (const record of records) {
    if (record.type === "lvl2" && record.url.includes("#q2-action-")) {
      const row = rows.get(record.hierarchy.lvl2);
      if (row) {
        actions.push({
          name: record.hierarchy.lvl2,
          type: row.type,
          description: shorten(descriptions.get(record.url) || row.summary, 360),
          url: book.url + record.url.replace(/^\//, "").replace("#", "/#"),
        });
      }
    }
  }
  if (!actions.length) {
    throw new Error(`no actions found in ${index}`);
  }
  return actions;
}

// The actions of all the distributions; one that several of them include is
// listed once, with the first distribution's link and color.
async function distributionActions(distributions: any[], books: any[]) {
  const actions = new Map<string, any>();
  for (const distribution of distributions) {
    const book = books.find((b) => b.url === distribution.book);
    if (!book) {
      console.warn(`stacks: actions: no book has the URL ${distribution.book}`);
      continue;
    }
    const found = await section(`actions of ${distribution.title}`, [], () => bookActions(book));
    for (const action of found) {
      const seen = actions.get(action.name);
      if (seen) {
        seen.in.push(distribution.title);
      } else {
        actions.set(action.name, { ...action, in: [distribution.title], color: book.shelf?.color });
      }
    }
  }
  return [...actions.values()];
}

// --------------------------------------------------------------------- forum

async function forum({ title, tag, count = 6, exclude = [] }: any) {
  const topics = new Map<number, any>();
  for (let page = 0; page < 10; page++) {
    const data = await getJson(`${FORUM}/tag/${encodeURIComponent(tag)}.json?page=${page}`);
    const list = data.topic_list?.topics || [];
    for (const topic of list) {
      if (!exclude.includes(topic.id)) {
        topics.set(topic.id, topic);
      }
    }
    if (!list.length || !data.topic_list?.more_topics_url) {
      break;
    }
  }
  if (!topics.size) {
    console.warn(`stacks: forum: no topics are tagged ${tag}`);
  }
  const selected = [...topics.values()]
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, count)
    .map((topic) => ({
      title: topic.title,
      url: `${FORUM}/t/${topic.slug}/${topic.id}`,
      views: topic.views,
      likes: topic.like_count,
      year: topic.created_at.slice(0, 4),
      tags: (topic.tags || [])
        .map((t: any) => (typeof t === "string" ? t : t.name))
        .filter((name: string) => name !== tag)
        .slice(0, 3),
    }));
  return { title, tag, url: `${FORUM}/tag/${tag}`, topics: selected };
}

// ---------------------------------------------------------------------- news

// Items of the RSS feeds, newest first; a forum post that is in several feeds
// is listed once, with the first feed's link.
async function news({ feeds = [], count = 6 }: any) {
  const parser = new XMLParser();
  const posts = new Map<string, any>();
  for (const feed of feeds) {
    await section(`news feed ${feed}`, null, async () => {
      const xml = parser.parse(await (await getResponse(feed)).text());
      let items = xml?.rss?.channel?.item || [];
      items = Array.isArray(items) ? items : [items];
      for (const item of items) {
        const url = String(item.link);
        const id = url.match(/-(\d+)\/?$/)?.[1] || url;
        if (!posts.has(id)) {
          posts.set(id, {
            title: String(item.title),
            url,
            date: new Date(item.pubDate).toISOString().slice(0, 10),
          });
        }
      }
      return null;
    });
  }
  return [...posts.values()]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, count);
}

// ------------------------------------------------------------- link checking

async function checkLinks(entries: any[], name: string) {
  for (const entry of entries) {
    if (!entry.url) {
      continue;
    }
    try {
      const response = await fetch(entry.url);
      if (!response.ok) {
        console.warn(`stacks: ${name} link ${entry.url} returned HTTP ${response.status}`);
      }
    } catch (error) {
      console.warn(`stacks: ${name} link ${entry.url}: ${error}`);
    }
  }
}

// ---------------------------------------------------------------------- main

export async function main(catalog: string) {
  const config = await loadYamlPath(join(catalog, "books", "index.yml"));
  const books = [...(config.books || [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  const featured = config.featured || [];
  const distributions = config.distributions || [];
  await checkLinks([...books, ...featured], "Stacks");

  const pages = await Promise.all(
    books
      .filter((book) => book.pages?.index)
      .map((book) => section(`pages of ${book.title}`, [], () => bookPages(book))),
  );

  const stacks = {
    books: books.map(({ url, title, description, shelf = {} }) => (
      { url, title, description, ...shelf })),
    featured,
    pages: pages.flat(),
    glossary: config.glossary
      ? await section("glossary", [], () => glossary(config.glossary))
      : [],
    standalone: await section("stand-alone plugins", [], async () => standalonePlugins()),
    actions: await distributionActions(distributions, books),
    forums: (await Promise.all((config.forum || []).map((list: any) =>
      section(`forum ${list.tag}`, null, () => forum(list))))).filter(Boolean),
    news: config.news
      ? await section("news", [], () => news(config.news))
      : [],
    spotlight: config.spotlight || null,
  };

  fs.writeFileSync("./static/json/stacks.json", JSON.stringify(stacks, null, 2));
  // The install page shows the Spotlight too, without loading all of the above.
  fs.writeFileSync("./static/json/spotlight.json", JSON.stringify(stacks.spotlight, null, 2));
  console.log(
    `stacks: ${stacks.books.length} books, ${stacks.featured.length} featured, ` +
    `${stacks.pages.length} pages, ${stacks.glossary.length} glossary terms, ` +
    `${stacks.standalone.length} stand-alone plugins, ${stacks.actions.length} actions, ` +
    `${stacks.forums.map((f: any) => `${f.topics.length} forum topics tagged ${f.tag}`).join(", ")}, ` +
    `${stacks.news.length} news posts`,
  );
}

if (process.argv[1] === import.meta.filename) {
  let catalog = await getLibraryCatalog();
  try {
    await main(catalog);
  } finally {
    await cleanup(catalog);
  }
}
