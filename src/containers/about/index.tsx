import { projectDetails, summary } from '../../data/index.tsx';
import Sidebar from '../sidebar';
import { homePhoto } from '../../img';
import Summary from '../../components/resume/summary';
import SelectedProjects from '../../components/resume/selected-projects';

const About = () => (
  <div>
    <Sidebar />
    <div className="content">
      <div className="resume">
        <img
          className="home-photo"
          src={homePhoto}
          alt="Amie smiling beside a tan dog on a rocky beach, with water and evergreen islands behind them"
        />
        <Summary summary={summary} />
        <SelectedProjects projects={projectDetails} />
      </div>
    </div>
  </div>
);

export default About;
