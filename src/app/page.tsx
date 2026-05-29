import Image from "next/image";
import Hero from "./components/layout/Home/hero";
import Services from "./components/layout/Home/services";
import SafetyPage from "./components/layout/Home/features";
import DownloadSection from "./components/layout/Home/download";

export default function Home() {
  return (
    <>
     <Hero/>
     <Services/>
     <SafetyPage/>
     <DownloadSection/>
    </>
  );
}
