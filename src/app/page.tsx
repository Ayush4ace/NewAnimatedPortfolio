"use client"
import HomePage from "@/app/home/page";
import AboutPage from "@/app/about/page";
import SkillsPage from "@/app/skills/skills";
import ProjectPage from "@/app/projects/page";
import {useState} from "react";
import IntroAnimation from "@/components/IntroAnimation";
import {motion} from "framer-motion"


export default function Home() {
    const [introDone, setIntroDone] = useState(false);
  return (

      <>
          {!introDone && <IntroAnimation onFinish={() => setIntroDone(true)} />}

          {introDone && (

          <div>
              <HomePage/>
              <AboutPage/>
              <SkillsPage/>
              <ProjectPage/>
          </div>
          )}
      </>
  );
}
