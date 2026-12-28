import { describe, expect, it } from 'vitest';
import { ALL_CASE_STUDIES } from '../data/caseStudies';

describe('case study data', () => {
  it('has unique slugs', () => {
    const slugs = ALL_CASE_STUDIES.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it.each(ALL_CASE_STUDIES)('$slug has unique section ids and alt text on every image', (study) => {
    const ids = study.sections.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);

    const images = [study.cover, ...study.sections.flatMap((s) => s.images ?? [])];
    for (const image of images) expect(image.alt.trim()).not.toBe('');
  });

});
