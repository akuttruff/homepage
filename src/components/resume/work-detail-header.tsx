import React from 'react';

export interface WorkDetailType {
  img: string;
  alt: string;
  companyUrl: string;
  company: string | null;
  timeRange: string;
  title: string;
}

interface WorkDetailHeaderProps {
  detail: WorkDetailType;
}

/** One line: the company and the role on the left, the dates in grey on the right. */
const WorkDetailHeader = ({ detail }: WorkDetailHeaderProps): React.JSX.Element => {
  const {
    companyUrl,
    timeRange,
    title,
    company,
  } = detail;
  return (
    <div className="job-header">
      <h2 className="job-role">
        {company && (
          <a className="job-company" href={companyUrl} target="_blank" rel="noopener noreferrer">{company}</a>
        )}
        {' '}
        <span className="job-title">{title}</span>
      </h2>
      <div className="job-time">{timeRange}</div>
    </div>
  );
};

export default WorkDetailHeader;
