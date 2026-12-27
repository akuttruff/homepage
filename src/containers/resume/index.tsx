import React from 'react';
import WorkDetailList from '../../components/resume/work-detail-list';
import { educationDetails, talkDetails, workDetails } from '../../data/index.tsx';
import Page from '../../components/page';
import EducationDetails from '../../components/resume/education-details';
import TalkEntries from '../../components/resume/talk-entries';

const Resume = () => (
  <Page title="Work">
    <div className="resume">
      <WorkDetailList workDetails={workDetails} />
      <TalkEntries talkDetails={talkDetails} />
      <EducationDetails educationDetails={educationDetails} />
    </div>
  </Page>
);

export default Resume;
