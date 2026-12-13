import type React from 'react';
import knittingProjects from '../../data/knitting';
import type { LinkType } from '../../data/knitting';
import Sidebar from '../sidebar';

/** A link that opens in a new tab, as the page's other outside links do. */
const Out = ({ name, url }: LinkType): React.JSX.Element => (
  <a href={url} target="_blank" rel="noopener noreferrer">{name}</a>
);

const Knitting = (): React.JSX.Element => (
  <div>
    <Sidebar />
    <div className="content">
      <div className="resume">
        <h1 className="resume-subhead">Knitting</h1>
        {knittingProjects.map(({
          title, patternUrl, designer, publisher, details, yarn, photos,
        }, index) => (
          <div className={photos.length === 1 ? 'col project knit knit-solo' : 'col project knit'} key={title}>
            <div className="knit-head">
              <div className="project-title">
                {patternUrl ? <Out name={title} url={patternUrl} /> : title}
              </div>
              <div className="project-stack knit-credit">
                {designer && (
                  <>
                    Pattern by
                    {' '}
                    <Out name={designer.name} url={designer.url} />
                    {publisher && (
                      <>
                        {' for '}
                        <Out name={publisher.name} url={publisher.url} />
                      </>
                    )}
                    {' · '}
                  </>
                )}
                {details}
                {yarn && <div>{yarn}</div>}
              </div>
            </div>
            <div className="knit-photos">
              {photos.map(({
                src, alt, width, height, focus,
              }) => (
                <img
                  key={src}
                  src={src}
                  alt={alt}
                  width={width}
                  height={height}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  style={focus ? { objectPosition: focus } : undefined}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Knitting;
