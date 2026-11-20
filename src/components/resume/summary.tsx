interface SummaryProps {
  summary: { paragraphs: string[] };
}

const Summary = ({ summary }: SummaryProps): React.JSX.Element => (
  <div>
    <h1 className="resume-subhead">Summary</h1>
    <div className="description summary">
      {summary.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </div>
  </div>
);

export default Summary;
