import projectDetails from '../../data/projects';
import Sidebar from '../sidebar';
import ProjectList from '../../components/projects/project-list';

const Projects = () => (
  <div>
    <Sidebar />
    <div className="content">
      <div className="resume">
        <h1 className="resume-subhead">Software</h1>
        <p className="project-intro">
          A collection of software projects that I serve via
          {' '}
          <a href="https://tailscale.com" target="_blank" rel="noopener noreferrer">Tailscale</a>
          {' '}
          from my home server, a Mac Studio with 128 GB of memory, running
          {' '}
          <a href="https://en.wikipedia.org/wiki/Open_weights" target="_blank" rel="noopener noreferrer">open-weights models</a>
          {' '}
          in
          {' '}
          <a href="https://lmstudio.ai" target="_blank" rel="noopener noreferrer">LM Studio</a>
          .
        </p>
        <ProjectList projectDetails={projectDetails} />
      </div>
    </div>
  </div>
);

export default Projects;
