import { projectDetails, summary } from '../../data/index.tsx';
import Sidebar from '../sidebar';
import { homePhoto } from '../../img';
import { placeholderStyle, useArrived } from '../../components/photo';
import Summary from '../../components/resume/summary';
import SelectedProjects from '../../components/resume/selected-projects';

const About = () => {
  const [arrived, loadProps] = useArrived();
  return (
    <div>
      <Sidebar />
      <div className="content">
        <div className="resume">
          {/* On a desktop, the photo and the summary sit side by side; on a phone, the photo comes first. */}
          <div className="home-intro">
            {/* A blurred copy of the photo fills its frame until the photo arrives and fades in over it. */}
            <div className="home-photo" style={placeholderStyle(homePhoto)}>
              <img
                className={arrived(homePhoto) ? 'photo-fade is-shown' : 'photo-fade'}
                src={homePhoto}
                alt="Amie smiling beside a tan dog on a rocky beach, with water and evergreen islands behind them"
                width={1182}
                height={666}
                /* The first thing on the page, so the browser fetches it before anything else.
                   (React 18 passes the lowercase attribute through as is.) */
                {...{ fetchpriority: 'high' }}
                {...loadProps(homePhoto)}
              />
            </div>
            <Summary summary={summary} />
          </div>
          <SelectedProjects projects={projectDetails} />
        </div>
      </div>
    </div>
  );
};

export default About;
