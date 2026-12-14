import { readFileSync } from 'fs';
import { join } from 'path';
import { render, screen } from '@testing-library/react';
import WorkDetailList, { RESUME_PDF } from '../components/resume/work-detail-list';

describe('WorkDetailList', () => {
  it('links to the resume PDF as a download', () => {
    render(<WorkDetailList workDetails={[]} />);

    const link = screen.getByRole('link', { name: 'Download resume (PDF)' });
    expect(link).toHaveAttribute('href', RESUME_PDF);
    expect(link).toHaveAttribute('download');
  });

  it('links to the file that every build writes', () => {
    const { scripts } = JSON.parse(readFileSync(join(__dirname, '../../package.json'), 'utf8'));

    expect(scripts.build).toContain(`npm run resume -- build${RESUME_PDF}`);
  });

  it('is served as a file rather than rewritten to the app', () => {
    const rules: { source: string; target: string }[] = JSON.parse(
      readFileSync(join(__dirname, '../../amplify-rules.json'), 'utf8'),
    );
    const rewrite = rules.find(({ target }) => target === '/index.html');
    const pattern = new RegExp(rewrite!.source.slice(2, -2));

    expect(pattern.test(RESUME_PDF)).toBe(false);
    expect(pattern.test('/work')).toBe(true);
  });
});
