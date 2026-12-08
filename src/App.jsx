import Footer from "./components/Footer";
import Hero from "./components/Hero";
import MentalityWall from "./components/MentalityWall";
import Navbar from "./components/Navbar";
import PitWall from "./components/PitWall";
import RaceTimeline from "./components/RaceTimeline";
import SeasonReview from "./components/SeasonReview";
import quotesData from "./data/quotes.json";
import races from "./data/races.json";
import season2026 from "./data/season2026.json";
import site from "./data/site.json";
import stats from "./data/stats.json";

export default function App() {
  return (
    <div className="site-shell">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-orange focus:px-4 focus:py-2 focus:font-mono focus:text-[11px] focus:text-carbon"
      >
        跳至主要内容
      </a>

      <Navbar />

      <main id="main-content">
        <Hero stats={stats} site={site} quotes={quotesData.quotes} />
        <SeasonReview data={season2026} section={site.sections.season2026} />
        <RaceTimeline races={races} section={site.sections.races} />
        <MentalityWall
          data={quotesData}
          section={site.sections.mentality}
          driverNumber={site.number.split(" / ")[0]}
        />
        <PitWall
          section={site.sections.pitWall}
          site={site}
          stats={stats}
          raceCount={races.length}
          quoteCount={quotesData.quotes.length}
        />
      </main>

      <Footer />
    </div>
  );
}
