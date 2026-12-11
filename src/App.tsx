import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import SafariSearchBar from './components/SafariSearchBar'
import GreaterPurpose from './components/GreaterPurpose'
import EstimateCTA from './components/EstimateCTA'
import ManagingDirector from './components/ManagingDirector'
import About from './components/About'
import ChildrenFoundation from './components/ChildrenFoundation'
import WhyUs from './components/WhyUs'
import HowBookingWorksCTA from './components/HowBookingWorksCTA'
import HowItWorks from './components/HowitWorks'
import Gallery from './components/Gallery'
import Services from './components/Services'
import Languages from './components/Languages'
import BestTimeToVisit from './components/BestTimeToVisit'
import Contact from './components/Contact'
import GoogleReviews from './components/GoogleReviews'
import Footer from './components/Footer'
import ScrollToTopButton from './components/ScrollToTopButton'
import WhatsAppButton from './components/WhatsAppButton'
import Packages from './components/Packages'
import PrivateTours from './components/PrivateTours'
import BigFive from './components/BigFive'
import UglyFive from './components/UglyFive'
import Connect from './components/Connect'
import FAQ from './components/FAQ'
import Destinations from './components/Destinations'
import CountryComparison from './components/CountryComparison'
import Stats from './components/Stats'
import MedicalAssurance from './components/MedicalAssurance'
import TrekkingChecklist from './components/TrekkingChecklist'
import Mission from './components/Mission'
import Partnership from './components/Partnership'
import Team from './components/Team'

const ServiceDetail = lazy(() => import('./components/ServiceDetail'))
const DestinationDetail = lazy(() => import('./components/DestinationDetail'))
const Donate = lazy(() => import('./components/Donate'))
const Estimate = lazy(() => import('./components/Estimate'))
const BookingHowItWorks = lazy(() => import('./components/BookingHowItWorks'))
const AboutPage = lazy(() => import('./components/AboutPage'))
const TravelPartners = lazy(() => import('./components/TravelPartners'))
const Honeymoons = lazy(() => import('./components/Honeymoons'))
const GorillaTrekkingGuide = lazy(() => import('./components/GorillaTrekkingGuide'))
const BestTimeToVisitPage = lazy(() => import('./components/BestTimeToVisitPage'))
const ContactPage = lazy(() => import('./components/ContactPage'))
const OurPurposePage = lazy(() => import('./components/OurPurposePage'))
const SafariSearchPage = lazy(() => import('./components/SafariSearchPage'))

const HomePage = () => (
  <>
    <Hero />
    <SafariSearchBar floating />
    <GreaterPurpose />
    <Services />
    <EstimateCTA />
    <ManagingDirector />
    <About />
    <ChildrenFoundation />
    <Mission />
    <Destinations />
    <CountryComparison />
    <WhyUs />
    <HowItWorks />
    <HowBookingWorksCTA />
    <TrekkingChecklist />
    <Gallery />
    <Languages />
    <BestTimeToVisit />
    <FAQ />
    <BigFive />
    <UglyFive />
    <PrivateTours />
    <Packages />
    <MedicalAssurance />
    <Stats />
    <Partnership />
    <Contact />
    <Team />
  </>
);

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/connect" element={<Connect />} />
        <Route path="/services/:serviceId" element={
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" /></div>}>
            <ServiceDetail />
          </Suspense>
        } />
        <Route path="/destinations/:destinationId" element={
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" /></div>}>
            <DestinationDetail />
          </Suspense>
        } />
        <Route path="/donate" element={
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" /></div>}>
            <Donate />
          </Suspense>
        } />
        <Route path="/estimate" element={
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" /></div>}>
            <Estimate />
          </Suspense>
        } />
        <Route path="/how-booking-works" element={
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" /></div>}>
            <BookingHowItWorks />
          </Suspense>
        } />
        <Route path="/about" element={
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" /></div>}>
            <AboutPage />
          </Suspense>
        } />
        <Route path="/travel-partners" element={
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" /></div>}>
            <TravelPartners />
          </Suspense>
        } />
        <Route path="/honeymoons" element={
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" /></div>}>
            <Honeymoons />
          </Suspense>
        } />
        <Route path="/gorilla-trekking-guide" element={
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" /></div>}>
            <GorillaTrekkingGuide />
          </Suspense>
        } />
        <Route path="/best-time-to-visit" element={
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" /></div>}>
            <BestTimeToVisitPage />
          </Suspense>
        } />
        <Route path="/contact" element={
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" /></div>}>
            <ContactPage />
          </Suspense>
        } />
        <Route path="/our-purpose" element={
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" /></div>}>
            <OurPurposePage />
          </Suspense>
        } />
        <Route path="/safaris" element={
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" /></div>}>
            <SafariSearchPage />
          </Suspense>
        } />
      </Routes>
      <GoogleReviews />
      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton />
    </BrowserRouter>
  )
}

export default App
