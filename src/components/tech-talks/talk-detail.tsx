import React from 'react';

export interface TalkDetailType {
  title: string;
  talkSrc: string;
  location: string;
  summaryId: string;
  summary: string;
  talkComponent: React.ReactNode;
}

interface TalkDetailProps {
  detail: TalkDetailType;
}

const TalkDetail = ({ detail }: TalkDetailProps) => {
  const {
    title,
    talkSrc,
    location,
    summaryId,
    summary,
    talkComponent,
  } = detail;

  return (
    <div className="col project talk">
      <div className="project-title">
        <a href={talkSrc} target="_blank" rel="noopener noreferrer">{title}</a>
      </div>
      <div className="project-meta talk-venue">{location}</div>
      <div className="talk-media">{talkComponent}</div>
      <div id={summaryId} className="project-summary">{summary}</div>
    </div>
  );
};

export default TalkDetail;
