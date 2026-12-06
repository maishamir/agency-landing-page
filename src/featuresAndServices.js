import transform from "./assets/images/mobile/image-transform.jpg";
import transformDesktop from "./assets/images/desktop/image-transform.jpg";
import standOut from "./assets/images/mobile/image-stand-out.jpg";
import standOutDesktop from "./assets/images/desktop/image-stand-out.jpg";
import graphicDesign from "./assets/images/mobile/image-graphic-design.jpg";
import graphicDesignDesktop from "./assets/images/desktop/image-graphic-design.jpg";
import photography from "./assets/images/mobile/image-photography.jpg";
import photographyDesktop from "./assets/images/desktop/image-photography.jpg";

export const features = [
  {
    id: 1,
    title: "Transform your brand",
    text: "We are a full-service creative agency specializing in helping brands grow fast. Engage your clients through comelling visuals that do most of the marketing for you.",
    imgURL: transform,
    desktopImg: transformDesktop,
    variant: "yellow",
  },
  {
    id: 2,
    title: "Stand out to the right audience",
    text: "Using a collaborative formula of designers, researchers, photographers, videographers, and copywriters, we'll build and extend you brand in digital places.",
    imgURL: standOut,
    desktopImg: standOutDesktop,
    variant: "red",
  },
];

export const services = [
  {
    id: 1,
    title: "Graphic Design",
    text: "Great design makes you memorable. We deliver artwork that underscores your brand message and captures potential clients' attention.",
    imgURL: graphicDesign,
    desktopImg: graphicDesignDesktop,
    color: "green",
  },
  {
    id: 2,
    title: "Photography",
    text: "Increase your credibility by getting the most stunning, high-quality photos that improve your business image.",
    imgURL: photography,
    desktopImg: photographyDesktop,
    color: "blue",
  },
];
