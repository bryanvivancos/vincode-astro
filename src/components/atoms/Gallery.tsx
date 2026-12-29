import { useEffect } from "react";
import PhotoSwipeLightbox from "photoswipe/lightbox";
import "photoswipe/style.css";

export default function GalleryReact({
    galleryID,
    images,
    alt = "Imagen de servicio",
    fill = false,
}: {
    galleryID: string;
    images: Array<string>;
    alt?: string;
    /** Las miniaturas llenan la tarjeta en vez de medir 384 px. Con varias imágenes, la primera ocupa todo el ancho si son impares. */
    fill?: boolean;
}) {
    const fillCols = images.length === 1 ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2";
    const fillSpan =
        images.length > 1 && images.length % 2 === 1
            ? "md:[&>a:first-child]:col-span-2"
            : "";
    useEffect(() => {
        let lightbox = new PhotoSwipeLightbox({
            gallery: "#" + galleryID,
            children: "a",
            pswpModule: () => import("photoswipe"),
        });
        lightbox.init();

        return () => {
            lightbox.destroy();
        };
    }, []);

    return (
        <div className="pswp-gallery" id={galleryID}>
            {/* {props.map(({image, index}: {image: string, index:number}) => ( */}
            <div
                className={
                    fill
                        ? `grid ${fillCols} ${fillSpan} gap-4`
                        : "flex max-md:flex-wrap justify-center items-center gap-4"
                }
            >
                {images.map((img, index) => (
                    <a
                        key={index}
                        href={`/services-imgs/${img}.png`}
                        data-pswp-width="1920"
                        data-pswp-height="1536"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <img
                            src={`/services-imgs/${img}.webp`}
                            alt={images.length > 1 ? `${alt} — captura ${index + 1}` : alt}
                            loading="lazy"
                            decoding="async"
                            className={fill ? "w-full rounded-md object-cover" : "md:w-96 rounded-md object-cover"}
                        />
                    </a>
                ))}
            </div>

            {/* <a
            href={`/services-imgs/${images}.png`}
            data-pswp-width="1920"
            data-pswp-height="1536"
            target="_blank"
            rel="noreferrer"
            >
            <img src={`/services-imgs/${images}.webp`} 
                alt="Imagen de servicio" 
                className="w-auto h-full rounded-lg object-cover"
            />
            </a> */}
            {/* ))} */}
        </div>
    );
}
