import { talkDetails } from '../../data/index.tsx';
import Sidebar from '../sidebar';
import TalkList from '../../components/tech-talks/talk-list';

const TechTalks = () => (
  <div>
    <Sidebar />
    <div className="content">
      <div className="resume">
        <h1 className="resume-subhead">Tech Talks</h1>
        <TalkList talkDetails={talkDetails} />
      </div>
    </div>
  </div>
);

export default TechTalks;
