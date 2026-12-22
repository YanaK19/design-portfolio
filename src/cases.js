const caseFiles = import.meta.glob('./content/cases/*.json', {
  eager: true,
  import: 'default',
});

export const cases = Object.entries(caseFiles).map(([path, content]) => ({
  ...content,
  slug: path.split('/').at(-1).replace(/\.json$/, ''),
}));
