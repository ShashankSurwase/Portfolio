import DataPlatformCanvas from "@/components/folio/DataPlatformCanvas";
import FolioNav from "@/components/folio/FolioNav";
import FolioHero from "@/components/folio/FolioHero";
import FolioAbout from "@/components/folio/FolioAbout";
import FolioStats from "@/components/folio/FolioStats";
import FolioJourney from "@/components/folio/FolioJourney";
import FolioProjects from "@/components/folio/FolioProjects";
import FolioSkills from "@/components/folio/FolioSkills";
import FolioCertifications from "@/components/folio/FolioCertifications";
import FolioContact from "@/components/folio/FolioContact";
import FolioFooter from "@/components/folio/FolioFooter";

export default function Home() {
  return (
    <div className="folio min-h-screen">
      <DataPlatformCanvas />
      <div className="relative z-10">
        <FolioNav />
        <main>
          <div className="lg:min-h-[100svh] lg:flex lg:flex-col lg:justify-between">
            <FolioHero />
            <FolioStats />
          </div>
          <FolioAbout />
          <FolioJourney />
          <FolioProjects />
          <FolioSkills />
          <FolioCertifications />
          <FolioContact />
        </main>
        <FolioFooter />
      </div>
    </div>
  );
}
