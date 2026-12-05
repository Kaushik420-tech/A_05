import { useEffect, useRef, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import TechnologySection from './components/TechnologySection.jsx';
import Footer from './components/Footer.jsx';

const MINIMUM_LOADING_TIME = 400;

export default function App() {
  const [technologies, setTechnologies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const [stack, setStack] = useState([]);
  const stackIdsRef = useRef(new Set());

  useEffect(() => {
    const controller = new AbortController();

    async function loadTechnologies() {
      setLoading(true);
      setError('');

      try {
        const [response] = await Promise.all([
          fetch('/data/technologies.json', { signal: controller.signal }),
          new Promise((resolve) => setTimeout(resolve, MINIMUM_LOADING_TIME)),
        ]);

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error('The technology catalogue must be an array.');
        }

        if (!controller.signal.aborted) setTechnologies(data);
      } catch (loadError) {
        if (loadError.name !== 'AbortError' && !controller.signal.aborted) {
          setError('The technology catalogue could not be loaded.');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadTechnologies();

    return () => controller.abort();
  }, [retryCount]);

  const addedIds = new Set(stack.map((technology) => technology.id));

  const handleAdd = (technology) => {
    if (stackIdsRef.current.has(technology.id)) {
      toast.warning(`${technology.name} is already in your stack.`);
      return;
    }

    stackIdsRef.current.add(technology.id);
    setStack((current) => [...current, technology]);
    toast.success(`${technology.name} added to your stack.`);
  };

  const handleRemove = (technology) => {
    stackIdsRef.current.delete(technology.id);
    setStack((current) => current.filter((item) => item.id !== technology.id));
    toast.info(`${technology.name} removed from your stack.`);
  };

  const handleRemoveAll = () => {
    if (stackIdsRef.current.size === 0) return;
    stackIdsRef.current.clear();
    setStack([]);
    toast.info('Your stack has been cleared.');
  };

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <TechnologySection
          technologies={technologies}
          loading={loading}
          error={error}
          onRetry={() => setRetryCount((count) => count + 1)}
          addedIds={addedIds}
          onAdd={handleAdd}
          stack={stack}
          onRemove={handleRemove}
          onRemoveAll={handleRemoveAll}
        />
      </main>

      <Footer />

      <ToastContainer
        position="bottom-right"
        autoClose={2400}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        pauseOnHover
        theme="light"
        limit={3}
      />
    </div>
  );
}
