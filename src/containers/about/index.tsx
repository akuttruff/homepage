import { projectDetails, summary } from '../../data/index.tsx';
import Page from '../../components/page';
import { homePhoto } from '../../img';
import { placeholderStyle, useArrived } from '../../components/photo';
import Summary from '../../components/resume/summary';
import SelectedProjects from '../../components/resume/selected-projects';

const About = () => {
  const [arrived, loadProps] = useArrived();
  return (
    <Page title="Home">
      <div className="resume">
        <h1 className="visually-hidden">Amie Kuttruff</h1>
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
    </Page>
  );
};

export default About;
