import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import type {PageRoute} from './data/amyndraData';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {HomePage} from './pages/HomePage';
import {ResearchPage} from './pages/ResearchPage';
import {DascPage} from './pages/DascPage';
import {BlogPage} from './pages/BlogPage';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';

const VALID_PAGES: PageRoute[] = [
  'home',
  'research',
  'dasc',
  'blog',
  'about',
  'contact',
];

function parseHash(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (raw === 'projects' || raw === 'focus') return 'research';
  if (VALID_PAGES.includes(raw as PageRoute)) {
    return raw as PageRoute;
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(parseHash);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseHash());
      window.scrollTo({top: 0, behavior: 'auto'});
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (page: PageRoute) => {
    setActivePage(page);
    window.location.hash = page === 'home' ? '' : `#${page}`;
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  return (
    <div className="flex min-h-screen flex-col bg-page text-ink">
      <Navbar activePage={activePage} onNavigate={navigate} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.16}}
          >
            {activePage === 'home' && <HomePage onNavigate={navigate} />}
            {activePage === 'research' && <ResearchPage onNavigate={navigate} />}
            {activePage === 'dasc' && <DascPage onNavigate={navigate} />}
            {activePage === 'blog' && <BlogPage />}
            {activePage === 'about' && <AboutPage onNavigate={navigate} />}
            {activePage === 'contact' && <ContactPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
