import Navbar from './components/Navbar.jsx';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <section className="container" style={{ minHeight: '70vh', paddingTop: '5rem' }}>
          <h1>DevStack is taking shape.</h1>
        </section>
      </main>
    </div>
  );
}
