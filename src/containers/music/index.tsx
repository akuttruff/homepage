import Sidebar from '../sidebar';
import { musicDetails } from '../../data';

const Music = (): React.JSX.Element => {
  const {
    title,
    description,
    img,
    performances,
  } = musicDetails;

  return (
    <div>
      <Sidebar />
      <div className="content">
        <div className="resume">
          <h1 className="resume-subhead">{title}</h1>
          {/* Like Home: the photo with the description beside it on a desktop, then each performance laid out like a job. */}
          <div className="music-intro">
            <img
              src={img}
              alt="Outdoor string trio concert at Breitenbush Hot Springs, Oregon"
              className="music-photo"
              width={876}
              height={330}
            />
            <div className="description music-text">
              <p>{description}</p>
            </div>
          </div>
          {performances.length > 0 && (
            <>
              <h1 className="resume-subhead music-subhead">Performances</h1>
              {performances.map(({
                title: name, url, venue, date, description: about,
              }) => (
                <div className="col project performance" key={url}>
                  <div className="performance-head">
                    <div className="project-title">
                      <a href={url} target="_blank" rel="noopener noreferrer">{name}</a>
                    </div>
                    <div className="project-meta">{`${venue} · ${date}`}</div>
                  </div>
                  <div className="project-summary">{about}</div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Music;
