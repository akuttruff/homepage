import darkwater1 from '../img/knitting/darkwater-1.webp';
import darkwater2 from '../img/knitting/darkwater-2.webp';
import darkwater4 from '../img/knitting/darkwater-4.webp';
import wickerwork1 from '../img/knitting/wickerwork-1.webp';
import wickerwork3 from '../img/knitting/wickerwork-3.webp';
import wickerwork4 from '../img/knitting/wickerwork-4.webp';
import ornament2 from '../img/knitting/ornament-2.webp';
import ornament3 from '../img/knitting/ornament-3.webp';
import ornamentMitten from '../img/knitting/ornament-mitten.webp';
import underwing1 from '../img/knitting/underwing-1.webp';
import hvide1 from '../img/knitting/hvide-1.webp';
import hvide3 from '../img/knitting/hvide-3.webp';
import hvide4 from '../img/knitting/hvide-4.webp';
import blanket3 from '../img/knitting/blanket-3.webp';
import blanket4 from '../img/knitting/blanket-4.webp';
import blanket5 from '../img/knitting/blanket-5.webp';
import darkwater1Small from '../img/knitting/small/darkwater-1.webp';
import darkwater2Small from '../img/knitting/small/darkwater-2.webp';
import darkwater4Small from '../img/knitting/small/darkwater-4.webp';
import wickerwork1Small from '../img/knitting/small/wickerwork-1.webp';
import wickerwork3Small from '../img/knitting/small/wickerwork-3.webp';
import wickerwork4Small from '../img/knitting/small/wickerwork-4.webp';
import ornament2Small from '../img/knitting/small/ornament-2.webp';
import ornament3Small from '../img/knitting/small/ornament-3.webp';
import ornamentMittenSmall from '../img/knitting/small/ornament-mitten.webp';
import underwing1Small from '../img/knitting/small/underwing-1.webp';
import hvide1Small from '../img/knitting/small/hvide-1.webp';
import hvide3Small from '../img/knitting/small/hvide-3.webp';
import hvide4Small from '../img/knitting/small/hvide-4.webp';
import blanket3Small from '../img/knitting/small/blanket-3.webp';
import blanket4Small from '../img/knitting/small/blanket-4.webp';
import blanket5Small from '../img/knitting/small/blanket-5.webp';

export interface KnittingPhotoType {
  /** The full photo, for the lightbox. */
  src: string;
  /** A copy 600px on its shortest side, for the rows, where each photo shows at a few hundred pixels at most. */
  thumb: string;
  alt: string;
  /** The file's pixel size, so the page reserves the space before the image lands. */
  width: number;
  height: number;
  /** Which part stays in view when the photo is cropped to the row, as CSS object-position. */
  focus?: string;
}

export interface LinkType {
  name: string;
  url: string;
}

export interface KnittingProjectType {
  title: string;
  /** The pattern, linked from the title, when there is one. */
  patternUrl?: string;
  /** Who designed it, linked to their page. */
  designer?: LinkType;
  /** Who published it, when not the designer. */
  publisher?: LinkType;
  /** Weight and construction, a quiet line under the designer. */
  details: string;
  /** The yarn and colorway, once known. */
  yarn?: string;
  /** In the order they appear, all the same size. */
  photos: KnittingPhotoType[];
  /** Left off the page for now, without losing its entry. */
  hidden?: boolean;
}

const photo = (
  [src, thumb]: [string, string],
  alt: string,
  width: number,
  height: number,
  focus?: string,
): KnittingPhotoType => ({
  src, thumb, alt, width, height, focus,
});

const knittingProjects: KnittingProjectType[] = [
  {
    title: 'Darkwater',
    patternUrl: 'https://www.ravelry.com/patterns/library/darkwater',
    designer: { name: 'Jennifer Steingass', url: 'https://www.ravelry.com/designers/jennifer-steingass' },
    details: 'Fingering weight · top-down seamless yoke in stranded colorwork',
    photos: [
      photo([darkwater1, darkwater1Small], 'The first rows of the Darkwater yoke beside a cake of gray yarn', 1000, 1000),
      photo([darkwater2, darkwater2Small], 'The Darkwater yoke finished, the pattern fading to gray', 1000, 1000),
      photo([darkwater4, darkwater4Small], 'Wearing the second Darkwater, gray with a navy yoke', 750, 1000, '50% 25%'),
    ],
  },
  {
    title: 'Wickerwork Pullover',
    patternUrl: 'https://www.ravelry.com/patterns/library/wickerwork-pullover',
    designer: { name: 'Michele Wang', url: 'https://www.ravelry.com/designers/michele-wang' },
    details: 'Aran weight · knit flat in pieces and seamed',
    photos: [
      photo([wickerwork1, wickerwork1Small], 'Wearing the finished Wickerwork Pullover, a cabled lattice from hem to neck', 1000, 1000, '50% 30%'),
      photo([wickerwork3, wickerwork3Small], 'The Wickerwork lattice on the needles', 1000, 1000),
      photo([wickerwork4, wickerwork4Small], 'A close-up of the Wickerwork lattice above the ribbed hem', 750, 1000),
    ],
  },
  {
    title: 'Underwing Mitts',
    hidden: true,
    patternUrl: 'https://www.ravelry.com/patterns/library/underwing-mitts',
    designer: { name: 'Erica Heusser', url: 'https://www.ravelry.com/designers/erica-heusser' },
    details: 'Fingering weight · stranded colorwork with a moth and the phases of the moon',
    photos: [
      photo([underwing1, underwing1Small], 'The pair of Underwing mitts in charcoal and cream on a marble table', 760, 1000),
    ],
  },
  {
    title: 'Mitred Square Blanket',
    patternUrl: 'https://www.theknittingsquirrel.com/how-to-knit-a-mitred-square-blanket/',
    designer: { name: 'The Knitting Squirrel', url: 'https://www.theknittingsquirrel.com/blog/' },
    details: 'Garter-stitch mitered squares, each one picked up from its neighboring square',
    photos: [
      photo([blanket5, blanket5Small], 'A new square on the needles, with the dog asleep behind it', 1000, 750, '70% 50%'),
      photo([blanket4, blanket4Small], 'Finished rows of the blanket folded in a drawer with the next cake of yarn', 750, 1000),
      photo([blanket3, blanket3Small], 'The blanket spread out, squares joined in rows', 750, 1000),
    ],
  },
  {
    title: 'Mini Ornaments',
    details: 'Mini stockings and a mitten in cream cables and green and gold stripes',
    photos: [
      photo([ornament2, ornament2Small], 'A tiny cream stocking with a cable down the leg and a turned cuff', 1000, 1000),
      photo([ornament3, ornament3Small], 'Two mini stockings with hanging loops, one green and cream with a gold cuff, one cream and cabled', 1000, 1000),
      photo([ornamentMitten, ornamentMittenSmall], 'A tiny cream mitten with a braided cable, held in an open palm for scale', 768, 1024),
    ],
  },
  {
    title: 'Hvide',
    hidden: true,
    patternUrl: 'https://www.ravelry.com/patterns/library/hvide',
    designer: { name: 'ANKESTRiCK', url: 'https://www.ravelry.com/designers/ankestrick' },
    details: 'Fingering weight · top-down, garter-stitch V-neck sweater with drop shoulders',
    photos: [
      photo([hvide3, hvide3Small], 'Hvide finished and folded to show a sleeve', 750, 1000),
      photo([hvide4, hvide4Small], 'Hvide laid flat with its sleeves crossed, showing the garter-stitch shoulders', 750, 1000),
      photo([hvide1, hvide1Small], 'Wearing Hvide, a white V-neck sweater, under a lamp', 800, 1000),
    ],
  },
];

export default knittingProjects;
