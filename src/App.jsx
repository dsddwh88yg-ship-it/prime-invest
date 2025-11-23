import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Contacts from './components/Contacts';

const App = () => {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Contacts />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} Прайм Инвест. Все права защищены.</p>
      </footer>
    </div>
  );
};

export default App;
