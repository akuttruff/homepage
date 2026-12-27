import Page from '../../components/page';
import { musicDetails } from '../../data';
import { placeholderStyle, useArrived } from '../../components/photo';

const Music = (): React.JSX.Element => {
  const {
    title,
    description,
    img,
    performances,
  } = musicDetails;
  const [arrived, loadProps] = useArrived();

  return (
    <Page title="Music">
      <div className="resume">
        <h1 className="resume-subhead">{title}</h1>
        {/* Like Home: the photo with the description beside it on a desktop, then each performance laid out like a job. */}
        <div className="music-intro">
          <div className="music-photo" style={placeholderStyle(img)}>
            <img
              src={img}
              alt="Outdoor string trio concert at Breitenbush Hot Springs, Oregon"
              className={arrived(img) ? 'photo-fade is-shown' : 'photo-fade'}
              width={876}
              height={330}
              {...{ fetchpriority: 'high' }}
              {...loadProps(img)}
            />
          </div>
          <div className="description music-text">
            <p>{description}</p>
          </div>
        </div>
        {performances.length > 0 && (
          <>
            <h2 className="resume-subhead music-subhead">Performances</h2>
            {performances.map(({
              title: name, url, venue, date, description: about,
            }) => (
              <div className="col project performance" key={url}>
                <div className="performance-head">
                  <h3 className="project-title">
                    <a href={url} target="_blank" rel="noopener noreferrer">{name}</a>
                  </h3>
                  <div className="project-meta">{`${venue} · ${date}`}</div>
                </div>
                <div className="project-summary">{about}</div>
              </div>
            ))}
          </>
        )}
      </div>
    </Page>
  );
};

export default Music;
