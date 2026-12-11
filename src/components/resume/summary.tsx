interface SummaryProps {
  summary: { paragraphs: React.ReactNode[] };
}

const Summary = ({ summary }: SummaryProps): React.JSX.Element => (
  <div>
    <h1 className="resume-subhead">Summary</h1>
    <div className="description summary">
      {summary.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
    </div>
  </div>
);

export default Summary;
