import { motion } from "framer-motion";
import fadeIn from "../../Framer/Fadein.js";
import {
  python,
  sql,
  pandas,
  numpy,
  matplotlib,
  seaborn,
  powerbi,
  git,
  github,
  react,
} from "./Icons/Icons";
import Skill from "./Skill.jsx";

export default function Skills() {
  const skills = [
  { title: "Python", purpose: "Programming", logo: python },
  { title: "SQL", purpose: "Querying", logo: sql },
  { title: "Pandas", purpose: "Data Analysis", logo: pandas },
  { title: "NumPy", purpose: "Numerical Computing", logo: numpy },
  { title: "Matplotlib", purpose: "Visualisation", logo: matplotlib },
  { title: "Seaborn", purpose: "Visualisation", logo: seaborn },
  { title: "Power BI", purpose: "Dashboards", logo: powerbi },
  { title: "Git", purpose: "Version Control", logo: git },
  { title: "GitHub", purpose: "Collaboration", logo: github },
  { title: "React", purpose: "Framework", logo: react },
];


  return (
    <>
      <section
        id="skills"
        className="About w-full px-[2rem] md:px-[10rem] py-[4rem] md:py-[5rem] text-active bg-dark2 min-h-screen flex justify-center items-center"
        aria-label="Skills Section"
      >
        <div className="relative Container w-full max-w-[70rem] gap-7 h-full flex flex-col justify-center items-Start">
          <motion.header
            variants={fadeIn("", 0.3)}
            initial="hidden"
            whileInView={"show"}
            viewport={fadeIn("", 0.3).viewportOptions}
            className="Upper"
          >
            <h2 className="text-4xl md:text-6xl text-active">
              <span className="border-t-4 z-10 border-main">E</span>ssential Tools I
              use
            </h2>
            <p 
              className="z-10 text-sm text-justify md:text-lg text-unactive"
              itemProp="description"
            >
              The tools I use to analyse data and turn it into useful insights.
            </p>
          </motion.header>
          <div 
            className="Lower w-full flex flex-wrap justify-start items-center gap-3 md:gap-8"
            role="list"
            aria-label="Skills List"
          >
            {skills.map((skill, idx) => (
              <Skill
                key={idx}
                title={skill.title}
                purpose={skill.purpose}
                logo={skill.logo}
              />
            ))}
          </div>
          <div 
            className="w-[300px] rounded-full h-[300px] animate-customPulse absolute blur-3xl bg-active opacity-20 -top-[150px] -left-[150px]"
            aria-hidden="true"
          />
        </div>
      </section>
    </>
  );
}
