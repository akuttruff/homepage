import type React from 'react';
import { useState } from 'react';
import allKnittingProjects from '../../data/knitting';
import type { LinkType } from '../../data/knitting';
import Sidebar from '../sidebar';
import Lightbox from '../../components/lightbox';

/** The projects on the page: any marked hidden stay in the data but off the page. */
const knittingProjects = allKnittingProjects.filter((project) => !project.hidden);

/** A link that opens in a new tab, as the page's other outside links do. */
const Out = ({ name, url }: LinkType): React.JSX.Element => (
  <a href={url} target="_blank" rel="noopener noreferrer">{name}</a>
);

/** Which photo is open in the lightbox: its project, and its place among that project's photos. */
interface OpenPhotoType {
  project: number;
  photo: number;
}

const Knitting = (): React.JSX.Element => {
  const [openPhoto, setOpenPhoto] = useState<OpenPhotoType | null>(null);

  return (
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
                  src, thumb, alt, width, height, focus,
                }, photoIndex) => (
                  <button
                    key={src}
                    type="button"
                    className="knit-photo"
                    aria-label={`Enlarge: ${alt}`}
                    onClick={() => setOpenPhoto({ project: index, photo: photoIndex })}
                  >
                    <img
                      src={thumb}
                      alt={alt}
                      width={width}
                      height={height}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      style={focus ? { objectPosition: focus } : undefined}
                    />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Lightbox
        photos={openPhoto ? knittingProjects[openPhoto.project].photos : []}
        index={openPhoto?.photo ?? null}
        onIndex={(photo) => setOpenPhoto((current) => (current ? { ...current, photo } : current))}
        onClose={() => setOpenPhoto(null)}
      />
    </div>
  );
};

export default Knitting;
