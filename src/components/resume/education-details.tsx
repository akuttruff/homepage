import EducationDetail, { type EducationDetailType } from './education-detail';

interface EducationDetailsProps {
  educationDetails: EducationDetailType[];
}

const EducationDetails = ({ educationDetails }: EducationDetailsProps): React.JSX.Element => (
  <div>
    <h2 className="resume-subhead">Education</h2>
    <div className="edu">
      <ul>
        {educationDetails.map((detail, index) => <EducationDetail detail={detail} key={index} />)}
      </ul>
    </div>
  </div>
);

export default EducationDetails;
