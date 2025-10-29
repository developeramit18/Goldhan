import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const SwiperSlider = ({
  slides = [],
  autoplayDelay = 3000,
  loop = true,
  showPagination = true,
  showNavigation = true,
  className = "",
  buttonClass = "bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-sm transition-all duration-300",
  titleColor = "text-gray-800",
  highlightColor = "text-blue-600",
  descriptionColor = "text-gray-600",
}) => {
  return (
    <div className={`w-full py-6 sm:py-12 ${className}`}>
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: autoplayDelay, disableOnInteraction: false }}
        loop={loop}
        pagination={showPagination ? { clickable: true } : false}
        navigation={showNavigation}
        className="w-full h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 px-6 md:px-12 h-full">
              <div className="flex flex-col justify-center md:items-start space-y-4 text-center md:text-left w-full">
                <h1 className={`text-3xl md:text-5xl font-bold ${titleColor}`}>
                  {slide.title.split(" ").map((word, i) =>
                    word === "Goldhan" ? (
                      <span key={i} className={highlightColor}>
                        {word}{" "}
                      </span>
                    ) : (
                      word + " "
                    )
                  )}
                </h1>

                <p className={`${descriptionColor} md:max-w-md`}>
                  {slide.description}
                </p>

                {slide.button && (
                  <button
                    className={buttonClass}
                    onClick={slide.onButtonClick || (() => {})}
                  >
                    {slide.button}
                  </button>
                )}
              </div>
              <div className="flex justify-center items-center mt-8 md:mt-0">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full sm:w-3/4 sm:max-w-sm object-contain rounded-md drop-shadow-md"
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default SwiperSlider;
