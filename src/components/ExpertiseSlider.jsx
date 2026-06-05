import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { motion } from "framer-motion";
import "swiper/css";

const expertiseItems = [
  {
    title: "Prompt Engineering",
    description:
      "Crafting precise prompts for AI-driven test scenario generation and automation workflows.",
  },
  {
    title: "Automation Strategy",
    description:
      "Designing stable Selenium and Java test frameworks for long-term quality assurance.",
  },
  {
    title: "ERP Validation",
    description:
      "Testing end-to-end business processes across inventory, finance, and supply chain systems.",
  },
  {
    title: "Quality Engineering",
    description:
      "Applying test design, data validation, and risk-based testing to reduce production defects.",
  },
];

function ExpertiseSlider({ cardBase, hover3d }) {
  return (
    <Swiper
      modules={[Autoplay]}
      autoplay={{ delay: 2400, disableOnInteraction: false }}
      breakpoints={{
        0: { slidesPerView: 1, spaceBetween: 24 },
        768: { slidesPerView: 2, spaceBetween: 24 },
        1024: { slidesPerView: 2.8, spaceBetween: 28 },
        1280: { slidesPerView: 3.15, spaceBetween: 30 },
      }}
      loop
    >
      {expertiseItems.map((item) => (
        <SwiperSlide key={item.title} className="h-full">
          <motion.div
            className={`${cardBase} h-60`}
            style={{ perspective: 1500 }}
            whileHover={hover3d.whileHover}
            transition={hover3d.transition}
          >
            <h3 className="mb-3 text-xl font-semibold transition-colors duration-200 hover:text-[#58A6FF]">
              {item.title}
            </h3>
            <p className="leading-7 text-[#8B949E] transition-colors duration-200 hover:text-[#58A6FF]">
              {item.description}
            </p>
          </motion.div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default ExpertiseSlider;
