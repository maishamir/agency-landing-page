import "./Gallery.scss";
import milkImg from "../../assets/images/mobile/image-gallery-milkbottles.jpg";
import milkImgDesktop from "../../assets/images/desktop/image-gallery-milkbottles.jpg";
import coneImg from "../../assets/images/mobile/image-gallery-cone.jpg";
import coneImgDesktop from "../../assets/images/desktop/image-gallery-cone.jpg";
import orangeImg from "../../assets/images/mobile/image-gallery-orange.jpg";
import orangeImgDesktop from "../../assets/images/desktop/image-gallery-orange.jpg";
import sugarImg from "../../assets/images/mobile/image-gallery-sugar-cubes.jpg";
import sugarImgDesktop from "../../assets/images/desktop/image-gallery-sugar-cubes.jpg";

function Gallery() {
  return (
    <div className="gallery">
      <picture>
        <source media="(min-width >= 1024)" srcSet={milkImgDesktop} />
        <img src={milkImg} alt="" className="gallery__image"/>
      </picture>
      <picture>
        <source media="(min-width >= 1024)" srcSet={orangeImgDesktop} />
        <img src={orangeImg} alt="" className="gallery__image"/>
      </picture>
      <picture>
        <source media="(min-width >= 1024)" srcSet={coneImgDesktop} />
        <img src={coneImg} alt="" className="gallery__image"/>
      </picture>
      <picture>
        <source media="(min-width >= 1024)" srcSet={sugarImgDesktop} />
        <img src={sugarImg} alt="" className="gallery__image"/>
      </picture>
    </div>
  );
}

export default Gallery;
