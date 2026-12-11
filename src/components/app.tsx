import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import Resume from '../containers/resume/index';
import Music from '../containers/music/index';
import TechTalks from '../containers/tech-talks/index';
import Writing from '../containers/writing';
import Projects from '../containers/projects';
import About from '../containers/about';

const App = (): React.JSX.Element => (
  <Router>
    <Routes>
      <Route path="/" element={<Navigate to="/about" replace />} />
      <Route path="/work" element={<Resume />} />
      <Route path="/about" element={<About />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/talks" element={<TechTalks />} />
      <Route path="/music" element={<Music />} />
      <Route path="/writing" element={<Writing />} />
    </Routes>
  </Router>
);
export default App;
