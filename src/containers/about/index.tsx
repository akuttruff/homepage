import { projectDetails, summary } from '../../data/index.tsx';
import Sidebar from '../sidebar';
import Summary from '../../components/resume/summary';
import SelectedProjects from '../../components/resume/selected-projects';

const About = () => (
  <div>
    <Sidebar />
    <div className="content">
      <div className="resume">
        <Summary summary={summary} />
        <SelectedProjects projects={projectDetails} />
      </div>
    </div>
  </div>
);

export default About;
