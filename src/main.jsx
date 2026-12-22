import { lazy, StrictMode, Suspense, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Link, Route, Routes, useParams } from 'react-router-dom';
import { cases } from './cases.js';
import './styles.css';

const CaseEditor = import.meta.env.DEV ? lazy(() => import('./CaseEditor.jsx')) : null;

function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Портфолио` : 'Портфолио';
    window.scrollTo(0, 0);
  }, [title]);
}

function Home() {
  usePageTitle();

  return (
    <>
      <header className="intro">
        <h1>Портфолио<span>.</span></h1>
      </header>
      <section aria-labelledby="projects">
        <h2 id="projects">Проекты</h2>
        <div className="cards">
          {cases.map(({ slug, title, summary }) => (
            <Link className="card" to={`/cases/${slug}`} key={slug}>
              <h3>{title}</h3>
              <p>{summary}</p>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

function CasePage() {
  const { slug } = useParams();
  const project = cases.find((item) => item.slug === slug);
  usePageTitle(project?.title ?? 'Страница не найдена');

  if (!project) return <MissingPage />;

  return (
    <article className="case">
      <header>
        <h1>{project.title}</h1>
        <p className="lead">{project.summary}</p>
      </header>
      {project.sections.map(({ heading, body }, index) => (
        <section key={index}>
          <h2>{heading}</h2>
          <p>{body}</p>
        </section>
      ))}
    </article>
  );
}

function MissingPage() {
  return (
    <>
      <h1>Страница не найдена</h1>
      <Link to="/">Вернуться к проектам</Link>
    </>
  );
}

function App() {
  return (
    <HashRouter>
      <nav className="site-nav" aria-label="Основная навигация">
        <Link to="/">Портфолио</Link>
        {CaseEditor && <Link to="/admin">Добавить кейс</Link>}
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cases/:slug" element={<CasePage />} />
          {CaseEditor && (
            <Route
              path="/admin"
              element={<Suspense fallback={<p>Загрузка…</p>}><CaseEditor /></Suspense>}
            />
          )}
          <Route path="*" element={<MissingPage />} />
        </Routes>
      </main>
    </HashRouter>
  );
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
