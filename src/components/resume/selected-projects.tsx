import { Link } from 'react-router-dom';
import type { ProjectDetailType } from '../../data/index.tsx';

interface SelectedProjectsProps {
  projects: ProjectDetailType[];
}

const SelectedProjects = ({ projects }: SelectedProjectsProps): React.JSX.Element => (
  <div>
    <h1 className="resume-subhead">Selected Projects</h1>
    <div className="description selected-projects">
      <ul>
        {projects.map(({ title, url, stack, blurb }) => (
          <li key={url}>
            <a href={url} target="_blank" rel="noopener noreferrer">{title}</a>
            <span className="project-stack">{stack}</span>
            <div>{blurb}</div>
          </li>
        ))}
      </ul>
      <p className="more-projects">
        Screenshots and more on the <Link to="/projects">Software Projects</Link> page.
      </p>
    </div>
  </div>
);

export default SelectedProjects;
