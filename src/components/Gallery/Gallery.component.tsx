import Image from "next/image";
import { useCallback } from "react";
import { ButtonLink } from "src/components/Typography/Typography.component";
import { device } from "src/styles/theme";
import { Autoplay, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useMediaQuery } from "usehooks-ts";
import styles from "./Gallery.module.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const GALLERY_SIZE = 600;

const imageMap = Array.from({ length: 22 }).map((_, index) => ({
  id: index,
  file: `/gallery/${index}.jpg`,
}));

export const Gallery = () => {
  const isTablet = useMediaQuery(device.tablet);
  const isLaptop = useMediaQuery(device.laptop);

  const slidesPerView = useCallback(() => {
    if (isLaptop) {
      return 3;
    }

    if (isTablet) {
      return 2;
    }

    return 1;
  }, [isLaptop, isTablet]);

  return (
    <div className={styles.gallery}>
      <Swiper
        modules={[Keyboard, Autoplay]}
        spaceBetween={0}
        slidesPerView={slidesPerView()}
        freeMode={true}
        autoHeight={true}
        keyboard
        autoplay
      >
        {imageMap.map((image) => (
          <SwiperSlide key={image.id}>
            <Image
              src={image.file}
              width={1000}
              height={GALLERY_SIZE}
              alt={`Jen and Wade Engagement Photo #${image.id}`}
              quality={80}
              loading="lazy"
              style={{
                objectFit: "cover",
                height: `${GALLERY_SIZE}px`,
                width: "100%",
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className={styles.overlay}>
        <ButtonLink
          href="https://gallery.wildeyedphotography.com/-jenwade/gallery"
          target="_blank"
          rel="noopener noreferrer"
        >
          View all our engagement photos →
        </ButtonLink>
      </div>
    </div>
  );
};
