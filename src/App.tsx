import SiteHeader from "./components/SiteHeader";
import HomeHero from "./components/HomeHero";
import AcademicProfile from "./sections/AcademicProfile";
import Research from "./sections/Research";
import Publications from "./sections/Publications";
import Teaching from "./sections/Teaching";
import Supervision from "./sections/Supervision";
import AcademicActivities from "./sections/AcademicActivities";
import BackToTop from "./components/BackToTop";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#home">
        انتقل إلى المحتوى
      </a>
      <SiteHeader />
      <BackToTop />
      <main id="main-content">
        <HomeHero />
        <AcademicProfile />
        <Research />
        <Publications />
        <section
          className="teaching-supervision"
          id="teaching-supervision"
          tabIndex={-1}
          aria-label="التدريس والإشراف"
        >
          <Teaching />
          <Supervision />
        </section>
        <AcademicActivities />
        <Contact />
      </main>
    </>
  );
}
