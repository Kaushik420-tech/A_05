import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import TechnologySection from './components/TechnologySection.jsx';

const MINIMUM_LOADING_TIME = 400;

export default function App() {
  const [technologies, setTechnologies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const [stack, setStack] = useState([]);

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
          onAdd={(technology) => setStack((current) => [...current, technology])}
        />
      </main>
    </div>
  );
}
