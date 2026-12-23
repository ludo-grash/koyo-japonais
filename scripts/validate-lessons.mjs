import fs from 'node:fs';
import path from 'node:path';

const lessonsPath = path.resolve('src/data/lessons.json');
const lessons = JSON.parse(fs.readFileSync(lessonsPath, 'utf8'));

const seenIds = new Set();
const errors = [];

for (const [index, lesson] of lessons.entries()) {
  if (!lesson.id || seenIds.has(lesson.id)) {
    errors.push(`ID dupliqué ou manquant à l'index ${index}: ${lesson.id}`);
  }
  seenIds.add(lesson.id);

  if (lesson.type !== 'review') {
    if (!Array.isArray(lesson.lines) || lesson.lines.length > 4) {
      errors.push(`${lesson.id}: trop de répliques (${lesson.lines?.length ?? 0} > 4).`);
    }
    if ((lesson.newTokens?.length ?? 0) > 4) {
      errors.push(`${lesson.id}: trop de nouveaux éléments (${lesson.newTokens.length} > 4).`);
    }
    if (index > 0 && (!Array.isArray(lesson.recycledFrom) || lesson.recycledFrom.length === 0)) {
      errors.push(`${lesson.id}: doit recycler au moins une leçon précédente via recycledFrom.`);
    }
  }

  for (const ref of lesson.recycledFrom ?? []) {
    if (!seenIds.has(ref) || ref === lesson.id) {
      errors.push(`${lesson.id}: référence recycledFrom invalide ou future (${ref}).`);
    }
  }
}

if (errors.length > 0) {
  console.error('Échec de la validation des leçons :');
  for (const err of errors) console.error(' -', err);
  process.exit(1);
} else {
  console.log(`Validation OK : ${lessons.length} leçons conformes.`);
}
