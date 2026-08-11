import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Audiences from "@/components/Audiences";
import Services from "@/components/Services";
import WhyBioclin from "@/components/WhyBioclin";
import Process from "@/components/Process";
import GoogleReviews from "@/components/GoogleReviews";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";
import { getDictionary } from "@/content";
import { defaultLocale, isLocale } from "@/i18n/config";

export default async function Home({ params }) {
  const { locale } = await params;
  const active = isLocale(locale) ? locale : defaultLocale;
  const dict = await getDictionary(active);

  return (
    <>
      {/* Navbar is the only client component on the page, so it is handed the
          four slices it reads rather than the whole dictionary. */}
      <Navbar
        brand={dict.brand}
        nav={dict.nav}
        navCta={dict.navCta}
        ui={dict.ui}
        locale={active}
      />
      <main id="main">
        <Hero dict={dict} />
        <TrustBar dict={dict} />
        <Audiences dict={dict} />
        <Services dict={dict} />
        <WhyBioclin dict={dict} />
        <Process dict={dict} />
        <GoogleReviews dict={dict} />
        <CallToAction dict={dict} />
      </main>
      <Footer dict={dict} locale={active} />
    </>
  );
}
