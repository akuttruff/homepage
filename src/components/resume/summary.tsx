interface SummaryProps {
  summary: { paragraphs: React.ReactNode[] };
}

const Summary = ({ summary }: SummaryProps): React.JSX.Element => (
  <div className="description summary">
    {summary.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
  </div>
);

export default Summary;
