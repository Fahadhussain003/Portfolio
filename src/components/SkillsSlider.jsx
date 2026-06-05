import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { motion } from "framer-motion";
import "swiper/css";

const skillGroups = [
  {
    title: "Automation",
    items: ["Selenium WebDriver", "Java", "Test Automation", "Regression Testing"],
  },
  {
    title: "Manual Testing",
    items: ["Functional Testing", "Smoke Testing", "Regression Testing", "UAT Testing"],
  },
  {
    title: "Database",
    items: ["SQL Server", "Data Validation", "Stored Procedures", "Query Analysis"],
  },
  {
    title: "Tools",
    items: ["GitHub", "Git", "Jira", "ERP Systems"],
  },
];

function SkillsSlider({ cardBase, hover3d }) {
  return (
    <Swiper
      modules={[Autoplay]}
      autoplay={{ delay: 2200, disableOnInteraction: false }}
      breakpoints={{
        0: { slidesPerView: 1, spaceBetween: 24 },
        768: { slidesPerView: 2, spaceBetween: 24 },
        1024: { slidesPerView: 2.8, spaceBetween: 28 },
        1280: { slidesPerView: 3.15, spaceBetween: 30 },
      }}
      loop
    >
      {skillGroups.map((skill) => (
        <SwiperSlide key={skill.title} className="h-full">
          <motion.div
            className={`${cardBase} h-60`}
            style={{ perspective: 1500 }}
            whileHover={hover3d.whileHover}
            transition={hover3d.transition}
          >
            <h3 className="mb-4 text-xl font-semibold">{skill.title}</h3>
            <ul className="space-y-2 text-[#8B949E]">
              {skill.items.map((item) => (
                <li
                  key={item}
                  className="group flex items-center gap-2 transition-colors duration-200 hover:text-[#58A6FF]"
                >
                  <span className="transition-colors duration-200 group-hover:text-[#58A6FF]">
                    -
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default SkillsSlider;
