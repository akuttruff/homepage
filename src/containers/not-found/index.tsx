import { Link } from 'react-router-dom';
import Page from '../../components/page';

const NotFound = (): React.JSX.Element => (
  <Page title="Page not found">
    <div className="resume">
      <h1 className="resume-subhead">Page not found</h1>
      <div className="description">
        <p>There&apos;s no page at this address. You can head back to <Link to="/home">Home</Link>.</p>
      </div>
    </div>
  </Page>
);

export default NotFound;
