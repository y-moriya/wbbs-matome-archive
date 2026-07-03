import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useParams, Link, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import './index.css';

function WikiPage() {
  const { pageName } = useParams<{ pageName: string }>();
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPage = async () => {
      setLoading(true);
      setError(null);
      try {
        const url = `/markdown_pages/${encodeURIComponent(pageName || 'FrontPage')}.md`;
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Page not found');
        }
        const text = await response.text();
        setContent(text);
        
        // SEO optimization
        document.title = `${pageName || 'FrontPage'} - 人狼BBSまとめアーカイブ`;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
          metaDesc.setAttribute('content', text.substring(0, 150).replace(/\n/g, ' '));
        } else {
          const meta = document.createElement('meta');
          meta.name = 'description';
          meta.content = text.substring(0, 150).replace(/\n/g, ' ');
          document.head.appendChild(meta);
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPage();
  }, [pageName]);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error"><h2>Error</h2><p>{error}</p><Link to="/">Return to FrontPage</Link></div>;

  return (
    <div className="wiki-content markdown-body">
      <h1>{pageName}</h1>
      <ReactMarkdown 
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({node, ...props}) => {
            // Handle internal links
            if (props.href && props.href.endsWith('.md') && !props.href.startsWith('http')) {
              const internalPath = props.href.replace('.md', '');
              return <Link to={`/page/${encodeURIComponent(internalPath)}`}>{props.children}</Link>;
            }
            return <a target="_blank" rel="noopener noreferrer" {...props} />;
          }
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

function Sidebar({ pages }: { pages: string[] }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<string[]>([]);

  useEffect(() => {
    if (!query) {
      setResults(pages.slice(0, 50));
      return;
    }
    const lowerQuery = query.toLowerCase();
    const matches = pages.filter(p => p.toLowerCase().includes(lowerQuery)).slice(0, 100);
    setResults(matches);
  }, [query, pages]);

  return (
    <aside className="sidebar">
      <h2>Pages</h2>
      <input 
        type="text" 
        placeholder="Search pages..." 
        value={query}
        onChange={e => setQuery(e.target.value)}
        className="search-input"
      />
      <ul className="page-list">
        {results.map(page => (
          <li key={page}>
            <Link to={`/page/${encodeURIComponent(page)}`}>{page}</Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function Layout() {
  const [pages, setPages] = useState<string[]>([]);
  
  useEffect(() => {
    fetch('/pages_index.json')
      .then(res => res.json())
      .then(data => setPages(data.pages || []))
      .catch(console.error);
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>人狼BBSまとめサイト Archive</h1>
        <nav>
          <Link to="/page/FrontPage">Home</Link>
        </nav>
      </header>
      <div className="main-layout">
        <Sidebar pages={pages} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<WikiPage />} />
            <Route path="/page/:pageName" element={<WikiPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;
