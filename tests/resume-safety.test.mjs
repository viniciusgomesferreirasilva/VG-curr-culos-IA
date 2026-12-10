import test from 'node:test';
import assert from 'node:assert/strict';
import { preserveCandidateFacts } from '../src/resume-safety.mjs';

test('does not accept AI-generated work experience', () => {
  const candidate = { experiences: [] };
  const generated = {
    enhancedExperiences: [
      { role: 'Developer', company: 'Fictional Company', highlights: ['Invented result'] }
    ]
  };

  assert.deepEqual(preserveCandidateFacts(candidate, generated).experiences, []);
});

test('preserves the candidate experience entries exactly as provided', () => {
  const experiences = [
    { id: 'exp-1', role: 'Volunteer', company: 'Community group', highlights: ['Helped organize an event'] }
  ];
  const result = preserveCandidateFacts({ experiences }, { enhancedExperiences: [] });

  assert.equal(result.experiences, experiences);
  assert.deepEqual(result.experiences, experiences);
});

test('keeps suggested skills separate from declared skills', () => {
  const skills = ['Python'];
  const result = preserveCandidateFacts(
    { skills },
    { recommendedSkills: ['Docker', '  ', 42, 'Git'] }
  );

  assert.equal(result.skills, skills);
  assert.deepEqual(result.skills, ['Python']);
  assert.deepEqual(result.suggestedSkills, ['Docker', 'Git']);
});

test('returns empty arrays when candidate data is missing', () => {
  assert.deepEqual(preserveCandidateFacts(null, null), {
    experiences: [],
    skills: [],
    suggestedSkills: []
  });
});
