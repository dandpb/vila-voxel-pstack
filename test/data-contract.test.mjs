import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { SKILLS, BLOCOS, ARESTAS, PLAYBOOKS, RESUMO } from '../src/data/skills.js';
import { EXEMPLOS, TOTAL_EXEMPLOS } from '../src/data/exemplos.js';
import { VIDEOS, DECISION_VIDEO, TRACETOON_VIDEO } from '../src/data/videos.js';

const ROOT = process.cwd();
const ALLOWED_EDGE_TYPES = new Set(['invoca', 'alimenta', 'substitui', 'exige']);

test('skill catalog, blocks, edges, reverse links, playbooks, and summary stay consistent', () => {
  const skillIds = Object.keys(SKILLS);
  const skillSet = new Set(skillIds);
  const blockSkills = BLOCOS.flatMap((b) => b.skills);

  assert.equal(skillIds.length, RESUMO.total);
  assert.equal(BLOCOS.length, RESUMO.blocos);
  assert.equal(ARESTAS.length, RESUMO.arestas);
  assert.equal(blockSkills.length, skillIds.length);
  assert.equal(new Set(blockSkills).size, skillIds.length);
  assert.equal(PLAYBOOKS.length, 22);

  for (const b of BLOCOS) {
    assert.ok(b.skills.length <= 12, `Block ${b.id} exceeds 12 skills: ${b.skills.length}`);
  }
  for (const id of blockSkills) {
    assert.ok(skillSet.has(id), `Block references unknown skill: ${id}`);
  }
  for (const edge of ARESTAS) {
    assert.ok(skillSet.has(edge.de), `Edge source unknown: ${edge.de}`);
    assert.ok(skillSet.has(edge.para), `Edge target unknown: ${edge.para}`);
    assert.ok(ALLOWED_EDGE_TYPES.has(edge.tipo), `Unknown edge tipo: ${edge.tipo}`);
  }
  for (const skill of Object.values(SKILLS)) {
    for (const callee of skill.chama) {
      assert.ok(
        SKILLS[callee]?.chamado_por.includes(skill.id),
        `Missing reverse link: ${skill.id}.chama -> ${callee}.chamado_por`
      );
    }
    for (const caller of skill.chamado_por) {
      assert.ok(
        SKILLS[caller]?.chama.includes(skill.id),
        `Missing forward link: ${skill.id}.chamado_por -> ${caller}.chama`
      );
    }
  }
  for (const id of Object.keys(EXEMPLOS)) {
    assert.ok(skillSet.has(id), `Example references unknown skill: ${id}`);
  }
  const countedExamples = Object.values(EXEMPLOS).reduce(
    (sum, skill) => sum + (skill.exemplos?.length || 0),
    0
  );
  assert.equal(TOTAL_EXEMPLOS, countedExamples);
  assert.ok(TOTAL_EXEMPLOS > 0);
});

test('all skills have registered videos, and all media assets resolve to real files in public/', () => {
  const skillIds = Object.keys(SKILLS);
  const videoIds = Object.keys(VIDEOS);
  assert.equal(videoIds.length, skillIds.length);
  for (const id of skillIds) {
    assert.ok(VIDEOS[id], `Missing video metadata for skill: ${id}`);
  }

  const entries = [
    ...Object.entries(VIDEOS),
    ['DECISION_VIDEO', DECISION_VIDEO],
    ['TRACETOON_VIDEO', TRACETOON_VIDEO],
  ];
  for (const [key, item] of entries) {
    if (key in VIDEOS) {
      assert.ok(SKILLS[key], `Video key missing from SKILLS: ${key}`);
    }
    const mp4Path = path.join(ROOT, 'public', item.src.replace(/^\.\//, ''));
    assert.ok(fs.existsSync(mp4Path), `Missing video file for ${key}: ${mp4Path}`);
    if (item.poster) {
      const posterPath = path.join(ROOT, 'public', item.poster.replace(/^\.\//, ''));
      assert.ok(fs.existsSync(posterPath), `Missing poster file for ${key}: ${posterPath}`);
    }
  }

  assert.ok(fs.existsSync(path.join(ROOT, 'public', 'passeio.webm')));
  for (const comic of TRACETOON_VIDEO.comics || []) {
    const comicPath = path.join(ROOT, 'public', comic.src.replace(/^\.\//, ''));
    assert.ok(fs.existsSync(comicPath), `Missing comic image: ${comicPath}`);
  }
});
