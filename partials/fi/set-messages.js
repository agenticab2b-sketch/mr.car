'use strict';
// Authoring helper: merge explicit translations; optionally retain inline markup.
const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'messages.json');
const messages = JSON.parse(fs.readFileSync(file, 'utf8'));
const translations = JSON.parse(fs.readFileSync(0, 'utf8'));
const textOnly = translations._textOnly === true;
delete translations._textOnly;
for (const [id, value] of Object.entries(translations)) {
  const entry = messages.find(message => message.id === id);
  if (!entry || typeof value !== 'string') throw new Error(`Unknown message or invalid translation: ${id}`);
  let target = value;
  if (textOnly && entry.source.includes('<') && !value.includes('<')) {
    let replaced = 0;
    target = entry.source.replace(/(^|>)([^<]*[А-Яа-яЁёÕõÄäÖöÜü][^<]*)(?=<|$)/g, (_, prefix) => { replaced++; return prefix + value; });
    if (replaced === 0) target = entry.source.replace(/(^|>)([^<]*[A-Za-z][^<]*)(?=<|$)/g, (_, prefix) => { replaced++; return prefix + value; });
    if (replaced !== 1) throw new Error(`${id}: expected one inline text slot, got ${replaced}`);
  }
  entry.target = target;
}
fs.writeFileSync(file, JSON.stringify(messages, null, 2) + '\n');
console.log(`Translated ${Object.keys(translations).length} messages (${messages.filter(m => m.target !== null).length}/${messages.length}).`);
