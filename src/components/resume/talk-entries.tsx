import type { TalkDetailType } from '../../data/index.tsx';

interface TalkEntriesProps {
  talkDetails: TalkDetailType[];
}

/**
 * Talks on the Work page, each laid out like a job: the event and the place where the company and dates sit,
 * then the title, the summary, and the recording.
 */
const TalkEntries = ({ talkDetails }: TalkEntriesProps): React.JSX.Element => (
  <div className="talk-entries">
    <h2 className="resume-subhead">Talks</h2>
    {talkDetails.map(({
      title, talkSrc, location, summaryId, summary, talkComponent,
    }) => {
      const [event, place] = location.split(' · ');
      return (
        <div className="job talk-entry" key={title}>
          <div className="job-header">
            <div className="job-role">
              <span className="job-title">{event}</span>
              {place && <span className="job-time">{place}</span>}
            </div>
          </div>
          <div className="description talk-body">
            <h3 className="talk-heading">
              <a className="talk-title" href={talkSrc} target="_blank" rel="noopener noreferrer">{title}</a>
            </h3>
            <p id={summaryId}>{summary}</p>
            <div className="talk-media">{talkComponent}</div>
          </div>
        </div>
      );
    })}
  </div>
);

export default TalkEntries;
