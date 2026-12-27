import SkywardBlog from '../../components/writing/skyward-blog';
import Page from '../../components/page';
import skywardBlog from '../../data/skyward-blog.tsx';

const Writing = () => (
  <Page title="Writing">
    <SkywardBlog skywardBlog={skywardBlog} />
  </Page>
);

export default Writing;
