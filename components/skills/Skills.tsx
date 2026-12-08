"use client"

import Expertises from "./parts/Expertises"
import Proficiencies from "./parts/Proficiencies"
import { useTranslations } from "next-intl"
import { Reveal } from "../motion/Reveal"

const Skills = () => {
  const t = useTranslations("Skills")

  return (
    <section className="pt-24" id="skills">
      <Reveal distance={16}>
        <h2 className="text-primary mb-6 text-center text-sm font-bold tracking-widest uppercase">
          {t("sectionTitle")}
        </h2>
      </Reveal>
      <Expertises />
      <Proficiencies />
    </section>
  )
}

export default Skills
