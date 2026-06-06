const fs   = require('fs');
const path = require('path');

class JsonDB {
  constructor(filename) {
    this.filepath = path.join(__dirname, '..', 'data', filename);
    this.data = this._load();
  }

  _load() {
    try { return JSON.parse(fs.readFileSync(this.filepath, 'utf-8')); }
    catch { return {}; }
  }

  _save() {
    fs.writeFileSync(this.filepath, JSON.stringify(this.data, null, 2));
  }

  getAll(key) {
    return this.data[key] || [];
  }

  getById(key, id) {
    return this.getAll(key).find(item => item.id === parseInt(id));
  }

  insert(key, item) {
    const all = this.getAll(key);
    item.id = all.length ? Math.max(...all.map(i => i.id)) + 1 : 1;
    item.createdAt = new Date().toISOString();
    all.push(item);
    this.data[key] = all;
    this._save();
    return item;
  }

  update(key, id, data) {
    const all = this.getAll(key);
    const idx = all.findIndex(i => i.id === parseInt(id));
    if (idx === -1) return null;
    all[idx] = { ...all[idx], ...data, id: parseInt(id), updatedAt: new Date().toISOString() };
    this.data[key] = all;
    this._save();
    return all[idx];
  }

  delete(key, id) {
    const all  = this.getAll(key);
    const next = all.filter(i => i.id !== parseInt(id));
    if (next.length === all.length) return false;
    this.data[key] = next;
    this._save();
    return true;
  }
}

module.exports = JsonDB;
