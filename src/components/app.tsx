import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import Resume from '../containers/resume/index';
import Music from '../containers/music/index';
import Writing from '../containers/writing';
import Projects from '../containers/projects';
import About from '../containers/about';
import Knitting from '../containers/knitting';
import NotFound from '../containers/not-found';
import ScrollToTop from './scroll-to-top';

/**
 * The router renders a new page as soon as a link is followed, not in a React transition, so nothing else on the
 * page (the phone menu, say) can paint ahead of it and show the last page for a moment.
 */
const App = (): React.JSX.Element => (
  <Router useTransitions={false}>
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/work" element={<Resume />} />
      <Route path="/home" element={<About />} />
      <Route path="/about" element={<Navigate to="/home" replace />} />
      <Route path="/software" element={<Projects />} />
      <Route path="/projects" element={<Navigate to="/software" replace />} />
      {/* The talks now sit on the Work page; old links to /talks land there. */}
      <Route path="/talks" element={<Navigate to="/work" replace />} />
      <Route path="/music" element={<Music />} />
      <Route path="/knitting" element={<Knitting />} />
      <Route path="/writing" element={<Writing />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Router>
);
export default App;
