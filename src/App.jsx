import { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import Footer from './components/Footer.jsx';
import Hero from './components/Hero.jsx';
import Navbar from './components/Navbar.jsx';
import TechnologySection from './components/TechnologySection.jsx';

export default function App() {
  const [technologies, setTechnologies] = useState([]);
  const [status, setStatus] = useState('loading');
  const [reloadKey, setReloadKey] = useState(0);
  const [stack, setStack] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchTechnologies() {
      setStatus('loading');

      try {
        const response = await fetch('/data/technologies.json', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Catalogue request failed with status ${response.status}.`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error('Catalogue data should be an array.');
        }

        setTechnologies(data);
        setStatus('ready');
      } catch (error) {
        if (error.name !== 'AbortError') {
          setStatus('error');
        }
      }
    }

    fetchTechnologies();

    return () => controller.abort();
  }, [reloadKey]);

  function addToStack(technology) {
    if (stack.some((item) => item.id === technology.id)) {
      toast.warning(`${technology.name} is already in your stack.`);
      return;
    }

    setStack((currentStack) => {
      if (currentStack.some((item) => item.id === technology.id)) {
        return currentStack;
      }

      return [...currentStack, technology];
    });

    toast.success(`${technology.name} added to your stack.`);
  }

  function removeFromStack(technology) {
    setStack((currentStack) => currentStack.filter((item) => item.id !== technology.id));
    toast.info(`${technology.name} removed from your stack.`);
  }

  function clearStack() {
    if (stack.length === 0) return;

    setStack([]);
    toast.info('Your stack has been cleared.');
  }

  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero />
        <TechnologySection
          technologies={technologies}
          status={status}
          stack={stack}
          onAdd={addToStack}
          onRemove={removeFromStack}
          onClear={clearStack}
          onRetry={() => setReloadKey((currentKey) => currentKey + 1)}
        />
      </main>

      <Footer />

      <ToastContainer
        position="bottom-right"
        autoClose={2400}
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
