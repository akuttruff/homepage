import React from 'react';
import WorkDetailList from '../../components/resume/work-detail-list';
import { educationDetails, talkDetails, workDetails } from '../../data/index.tsx';
import Sidebar from '../sidebar';
import EducationDetails from '../../components/resume/education-details';
import TalkEntries from '../../components/resume/talk-entries';

const Resume = () => (
  <div>
    <Sidebar />
    <div className="content">
      <div className="resume">
        <WorkDetailList workDetails={workDetails} />
        <TalkEntries talkDetails={talkDetails} />
        <EducationDetails educationDetails={educationDetails} />
      </div>
    </div>
  </div>
);

export default Resume;
