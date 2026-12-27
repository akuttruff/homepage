import React from 'react';

export interface SocialLinkType {
  url: string;
  /** What the link is called, since it shows only an icon. */
  label: string;
  icon: React.ReactNode;
}

interface SocialLinkProps {
  link: SocialLinkType;
}

const SocialLink = ({ link }: SocialLinkProps) => {
  const { url, label, icon } = link;

  return (
    <li className="nav-item">
      <a href={url} aria-label={label} target="_blank" rel="noopener noreferrer">
        {icon}
      </a>
    </li>
  );
};

export default SocialLink;
