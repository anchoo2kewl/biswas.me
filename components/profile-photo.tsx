import { preload } from "react-dom";

const source = "/anshuman-biswas-autumn-portrait";
const srcSet = `${source}-1200.avif 1200w, ${source}.avif 1536w`;
const sizes = "(max-width: 950px) 100vw, 75vw";

export function ProfilePhoto() {
  preload(`${source}.avif`, { as: "image", type: "image/avif", imageSrcSet: srcSet, imageSizes: sizes, fetchPriority: "high" });
  return (
    <figure className="p-profile-photo">
      <picture>
        <source type="image/avif" srcSet={srcSet} sizes={sizes} />
        <img src={`${source}.jpg`} alt="Anshuman Biswas on an autumn woodland path" width={1536} height={1024} fetchPriority="high" />
      </picture>
    </figure>
  );
}
