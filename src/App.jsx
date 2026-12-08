
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/stats";
import About from "./components/About";
import Skills from "./components/Skills";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Stats />
        <About />
        <Skills />
      </main>
    </>
  );
}

export default App;
