import React from 'react';
import WorkDetailList from '../../components/resume/work-detail-list';
import { educationDetails, projectDetails, summary, workDetails } from '../../data/index.tsx';
import Sidebar from '../sidebar';
import EducationDetails from '../../components/resume/education-details';
import Summary from '../../components/resume/summary';
import SelectedProjects from '../../components/resume/selected-projects';

const Resume = () => (
  <div>
    <Sidebar />
    <div className="content">
      <div className="resume">
        <Summary summary={summary} />
        <SelectedProjects projects={projectDetails} />
        <WorkDetailList workDetails={workDetails} />
        <EducationDetails educationDetails={educationDetails} />
      </div>
    </div>
  </div>
);

export default Resume;
