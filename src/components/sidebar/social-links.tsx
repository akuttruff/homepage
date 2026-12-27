import React from 'react';
import type { SocialLinkType } from './social-link';
import SocialLink from './social-link';

export interface SocialLinksType {
  socialLinks: SocialLinkType[];
}

const SocialLinks = ({ socialLinks }: SocialLinksType) => (
  <nav aria-label="Profiles">
    <ul className="nav-list">
      {socialLinks.map((link, index) => <SocialLink link={link} key={index} />)}
    </ul>
  </nav>
);

export default SocialLinks;
