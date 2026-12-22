import { useState } from 'react';
import { cases } from './cases.js';

const sectionTitles = ['Задача', 'Решение', 'Результат'];

export default function CaseEditor() {
  const [message, setMessage] = useState('');

  function downloadCase(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const slug = form.get('slug').trim();
    const title = form.get('title').trim();
    const summary = form.get('summary').trim();
    const sections = sectionTitles.map((heading, index) => ({
      heading,
      body: form.get(`section-${index}`).trim(),
    })).filter(({ body }) => body);

    if (cases.some((item) => item.slug === slug)) {
      setMessage('Кейс с таким адресом уже существует.');
      return;
    }

    if (!title || !summary || !sections.length) {
      setMessage('Заполни название, описание и хотя бы один раздел.');
      return;
    }

    const json = JSON.stringify({ title, summary, sections }, null, 2);
    const url = URL.createObjectURL(new Blob([`${json}\n`], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${slug}.json`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage(`Сохрани ${slug}.json в папку src/content/cases.`);
  }

  return (
    <section className="editor">
      <h1>Новый кейс</h1>
      <p>Заполни форму и скачай JSON. Чтобы кейс появился на сайте, положи файл в <code>src/content/cases</code>.</p>
      <form onSubmit={downloadCase} onInput={() => setMessage('')}>
        <label>
          Адрес кейса
          <input name="slug" required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" placeholder="project-name" />
          <small>Латинские строчные буквы, цифры и дефисы.</small>
        </label>
        <label>Название<input name="title" required /></label>
        <label>Краткое описание<textarea name="summary" required rows={2} /></label>
        {sectionTitles.map((heading, index) => (
          <label key={heading}>{heading}<textarea name={`section-${index}`} rows={4} /></label>
        ))}
        <button type="submit">Скачать JSON</button>
        <p role="status">{message}</p>
      </form>
    </section>
  );
}
