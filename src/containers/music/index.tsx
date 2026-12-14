import Sidebar from '../sidebar';
import { musicDetails } from '../../data';

const Music = (): React.JSX.Element => {
  const {
    title,
    description,
    email,
    emailLabel,
    img,
  } = musicDetails;

  return (
    <div>
      <Sidebar />
      <div className="content">
        <div className="resume">
          <h1 className="resume-subhead">{title}</h1>
          <img
            src={img}
            alt="Outdoor string trio concert at Breitenbush Hot Springs, Oregon"
            className="music-photo"
            width="100%"
          />
          <div className="description music-text">
            <p>{description}</p>
            <p>
              <a href={email}>{emailLabel}</a>
              {' '}
              for more information.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Music;
