import WorkDetail, { type WorkDetailType } from './work-detail';

/** Written into build/ by every `npm run build` (scripts/resume.mjs), from the same data as this page. */
export const RESUME_PDF = '/Amie-Kuttruff-Resume.pdf';

interface WorkDetailListProps {
  workDetails: WorkDetailType[];
}

const WorkDetailList = ({ workDetails }: WorkDetailListProps): React.JSX.Element => (
  <div>
    <div className="subhead-row">
      <h1 className="resume-subhead">Work</h1>
      <a className="resume-download" href={RESUME_PDF} download>Download resume (PDF)</a>
    </div>
    {workDetails.map((detail, index) => <WorkDetail detail={detail} key={index} />)}
  </div>
);

export default WorkDetailList;
