import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Dosya yolları server klasörüne göre kurulur, böylece komut hangi klasörden çalıştırılırsa çalıştırılsın aynı dosya açılır.
const dbPath = join(import.meta.dirname, "riven.db");
const schemaPath = join(import.meta.dirname, "schema.sql");

// Dosya yoksa SQLite onu kendisi oluşturur.
const db = new DatabaseSync(dbPath);

// SQLite, REFERENCES kurallarını varsayılan olarak kontrol etmez. Bu satırla açıyoruz.
db.exec("PRAGMA foreign_keys = ON");

// Tabloları oluştur. schema.sql "IF NOT EXISTS" kullandığı için var olan veri korunur.
db.exec(readFileSync(schemaPath, "utf8"));

export default db;
