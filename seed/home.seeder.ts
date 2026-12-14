import { SiteSetting } from "../src/models";
import {
  DEFAULT_HOME_ETHOS,
  DEFAULT_HOME_HERO,
  DEFAULT_HOME_INDUSTRIES,
  DEFAULT_HOME_MARQUEE,
  DEFAULT_HOME_PROCESS,
  DEFAULT_HOME_SQUAD_BENEFITS,
  DEFAULT_HOME_TECHNOLOGIES,
} from "../src/lib/site-defaults";

export async function seedHomePage() {
  const homeSettings: Array<{ key: string; value: string }> = [
    { key: "home.hero", value: JSON.stringify(DEFAULT_HOME_HERO) },
    { key: "home.marquee", value: JSON.stringify(DEFAULT_HOME_MARQUEE) },
    { key: "home.ethos", value: JSON.stringify(DEFAULT_HOME_ETHOS) },
    { key: "home.industries", value: JSON.stringify(DEFAULT_HOME_INDUSTRIES) },
    { key: "home.technologies", value: JSON.stringify(DEFAULT_HOME_TECHNOLOGIES) },
    { key: "home.process", value: JSON.stringify(DEFAULT_HOME_PROCESS) },
    { key: "home.squadBenefits", value: JSON.stringify(DEFAULT_HOME_SQUAD_BENEFITS) },
  ];

  for (const setting of homeSettings) {
    await SiteSetting.updateOne(
      { key: setting.key },
      { $setOnInsert: setting },
      { upsert: true, runValidators: true }
    );
  }

  console.info("  ✓ Seeded Home Page sections (Hero, Marquee, Ethos, Industries, Tech Stack, Process, Squad Benefits).");
}
