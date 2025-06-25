"use client";

import { useRef, useState } from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

type ImageCarouselProps = {
  images: string[];
};

export default function ImageCarousel({ images }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderRef = useRef<Slider | null>(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: false,
    beforeChange: (_: number, next: number) => setCurrentIndex(next),
  };

  const handleIndicatorClick = (index: number) => {
    setCurrentIndex(index);
    sliderRef.current?.slickGoTo(index);
  };

  return (
    <div className="flex flex-col items-center md:items-end w-full md:w-5/6">
      <div className="relative w-full h-64 md:h-96 overflow-hidden">
        <Slider ref={sliderRef} {...settings}>
          {images.map((image, index) => (
            <div key={index} className="relative w-full h-64 md:h-96">
              <Image
                src={image}
                alt={`Slide ${index + 1}`}
                width={800}
                height={600}
                className="object-cover w-full h-full"
              />
            </div>
          ))}
        </Slider>
      </div>

      <div className="w-full flex space-x-2 mt-4">
        {images.map((_, index) => (
          <div
            key={index}
            className="flex-1 h-1 bg-gray-300 rounded-full overflow-hidden cursor-pointer"
            onClick={() => handleIndicatorClick(index)}
          >
            {index === currentIndex && (
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.5, ease: "linear" }}
                className="h-full bg-green-400"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
