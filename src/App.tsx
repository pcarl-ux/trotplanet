import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Destinations } from './pages/Destinations';
import { Experience } from './pages/Experience';
import { About } from './pages/About';
import { Help } from './pages/Help';
import { SignUp } from './pages/SignUp';
import { EmailVerification } from './pages/EmailVerification';
import { SignIn } from './pages/SignIn';
import { PartnerLogin } from './pages/PartnerLogin';
import { PartnerOnboarding } from './pages/PartnerOnboarding';
import { PartnerOnboardingSuccess } from './pages/PartnerOnboardingSuccess';
import { VendorDashboard } from './pages/VendorDashboard';
import { TourCMS } from './pages/TourCMS';
import { TourDetails } from './pages/TourDetails';
import { BookingCheckout } from './pages/BookingCheckout';
import { BookingVoucher } from './pages/BookingVoucher';
import { ChatBotTrigger } from './components/chatbot/ChatBotTrigger';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        {/* Construction Banner */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-amber-500 text-white py-2 overflow-hidden">
          <div className="animate-marquee whitespace-nowrap">
            <span className="text-sm font-medium mx-4">
              🚧 Construction ongoing.... Coming soon... 🚧
            </span>
            <span className="text-sm font-medium mx-4">
              🚧 Construction ongoing.... Coming soon... 🚧
            </span>
            <span className="text-sm font-medium mx-4">
              🚧 Construction ongoing.... Coming soon... 🚧
            </span>
            <span className="text-sm font-medium mx-4">
              🚧 Construction ongoing.... Coming soon... 🚧
            </span>
            <span className="text-sm font-medium mx-4">
              🚧 Construction ongoing.... Coming soon... 🚧
            </span>
          </div>
        </div>
        
        {/* Adjust header position to account for banner */}
        <div className="pt-10">
          <Header />
        </div>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/about" element={<About />} />
            <Route path="/help" element={<Help />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/verify-email" element={<EmailVerification />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/partner-login" element={<PartnerLogin />} />
            <Route path="/partner-onboarding" element={<PartnerOnboarding />} />
            <Route path="/partner-onboarding-success" element={<PartnerOnboardingSuccess />} />
            <Route path="/vendor" element={<VendorDashboard />} />
            <Route path="/vendor/tours/create" element={<TourCMS />} />
            <Route path="/tour/:id" element={<TourDetails />} />
            <Route path="/booking/:id" element={<BookingCheckout />} />
            <Route path="/booking-voucher" element={<BookingVoucher />} />
          </Routes>
        </main>
        <Footer />
        <ChatBotTrigger />
      </div>
    </Router>
  );
}

export default App;