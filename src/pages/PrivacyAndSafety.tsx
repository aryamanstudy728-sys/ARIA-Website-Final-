import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const PrivacyAndSafety: React.FC = () => {
  return (
    <div className="bg-background text-on-background antialiased selection:bg-primary-container selection:text-on-primary-container min-h-screen flex flex-col">
      <Navbar />

      <main className="w-full flex-grow">
        {/* Hero */}
        <header className="w-full bg-cream text-surface pt-[72px] pb-[80px] relative overflow-hidden">
          <div className="max-w-[1200px] mx-auto px-6 md:px-10 relative z-10">
            <p className="text-burgundy font-['Poppins',sans-serif] font-semibold text-[12px] md:text-[13px] uppercase tracking-[0.12em] mb-4">
              PRIVACY &amp; SAFETY
            </p>
            <h1 className="font-['Poppins',sans-serif] font-bold text-[#0C0A0B] mb-6 tracking-[-0.02em] leading-[1.1] whitespace-nowrap md:whitespace-nowrap" style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.5rem)' }}>
              Built for safety.<br />
              Designed with privacy in mind.
            </h1>
            <p className="font-['Glacial_Indifference','DM_Sans','Poppins',system-ui,sans-serif] text-[20px] md:text-[22px] text-[#2A2224] max-w-[700px] leading-[1.6]">
              ARIA is an AI-powered personal safety platform designed to detect potential emergencies when a user
              may not be able to manually trigger an SOS. We believe safety technology should be effective
              without unnecessarily compromising user privacy.
            </p>
          </div>
          <img
            alt=""
            aria-hidden="true"
            className="absolute right-[15%] top-1/2 -translate-y-1/2 w-[450px] h-[450px] md:w-[550px] md:h-[550px] lg:w-[650px] lg:h-[650px] object-contain opacity-[0.07] pointer-events-none z-0 hidden md:block"
            src="/images/privacy-decorative.png"
            width="650"
            height="650"
          />
        </header>

        {/* Content */}
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          {/* What ARIA May Process */}
          <section className="py-8 md:py-12 border-b border-outline-variant/30" aria-labelledby="what-aria-processes">
            <h2 id="what-aria-processes" className="font-['Poppins',sans-serif] font-semibold text-[32px] md:text-[36px] text-[#F2EDE9] mb-3 tracking-normal">
              What ARIA May Process
            </h2>
            <p className="font-['Glacial_Indifference','DM_Sans','Poppins',system-ui,sans-serif] text-[18px] text-[#D8D3D0] mb-6 max-w-[70ch]">
              Depending on the features enabled and permissions granted, ARIA may process:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 w-full">
              {[
                {
                  icon: 'graphic_eq',
                  title: 'Voice/audio signals',
                  desc: 'for detecting potential distress or emergency-related patterns.',
                },
                {
                  icon: 'sensors',
                  title: 'Accelerometer and gyroscope data',
                  desc: 'to identify unusual movement, impacts, or other relevant patterns.',
                },
                {
                  icon: 'location_on',
                  title: 'Location information',
                  desc: 'when required during an emergency workflow.',
                },
                {
                  icon: 'contact_emergency',
                  title: 'Account and emergency-contact information',
                  desc: 'required to provide the service.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-[#161415] border border-outline-variant/30 rounded-xl p-5 md:p-6 flex items-start gap-4 h-full"
                >
                  <div
                    className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-lg bg-[#5C1A24]/30 border border-[#5C1A24]/50 flex items-center justify-center flex-shrink-0"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-[#ffb2b8] text-[24px]">
                      {item.icon}
                    </span>
                  </div>
                  <div>
                    <p className="font-['Glacial_Indifference','DM_Sans','Poppins',system-ui,sans-serif] text-[18px] leading-[1.6] text-[#D8D3D0]">
                      <span className="font-semibold text-[#F2EDE9]">{item.title}</span>{' '}
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-l-[4px] border-[#ffb2b8] bg-[#5C1A24]/10 rounded-r-lg py-4 px-5 w-full">
              <p className="font-['Glacial_Indifference','DM_Sans','Poppins',system-ui,sans-serif] text-[18px] leading-[1.6] text-[#D8D3D0] max-w-[75ch]">
                We aim to follow a data-minimization approach—collecting and retaining only information necessary for the intended functionality.
              </p>
            </div>
          </section>

          {/* How We Handle Data */}
          <section className="py-8 md:py-12 border-b border-outline-variant/30" aria-labelledby="how-we-handle-data">
            <h2 id="how-we-handle-data" className="font-['Poppins',sans-serif] font-semibold text-[32px] md:text-[36px] text-[#F2EDE9] mb-3 tracking-normal">
              How We Handle Data
            </h2>
            <p className="font-['Glacial_Indifference','DM_Sans','Poppins',system-ui,sans-serif] text-[18px] text-[#D8D3D0] mb-6 max-w-[70ch]">
              ARIA is being designed with privacy-first principles, including:
            </p>
            <div className="w-full mb-6">
              {[
                'Secure communication between the application and backend.',
                'Restricted access to sensitive information.',
                'Minimal retention of raw audio and precise location data.',
                'Appropriate authentication and authorization controls.',
                'Use of anonymized or aggregated data where appropriate for research and system improvement.',
              ].map((item, index, array) => (
                <div key={index}>
                  <div className="flex items-start gap-3 py-4">
                    <div
                      className="w-6 h-6 min-w-[24px] min-h-[24px] rounded-full bg-[#5C1A24] text-[#F2EDE9] flex items-center justify-center flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      <span className="material-symbols-outlined text-[16px] leading-none">
                        check
                      </span>
                    </div>
                    <span className="font-['Glacial_Indifference','DM_Sans','Poppins',system-ui,sans-serif] text-[18px] leading-[1.6] text-[#D8D3D0]">
                      {item}
                    </span>
                  </div>
                  {index < array.length - 1 && <hr className="border-t border-outline-variant/30" />}
                </div>
              ))}
            </div>
            <p className="font-['Glacial_Indifference','DM_Sans','Poppins',system-ui,sans-serif] text-[18px] leading-[1.6] text-[#D8D3D0] w-full">
              Where third-party services are required for infrastructure, AI processing, notifications, or other functionality, only the information necessary for that service will be shared.
            </p>
          </section>

          {/* User Control */}
          <section className="py-8 md:py-12 border-b border-outline-variant/30" aria-labelledby="user-control">
            <h2 id="user-control" className="font-['Poppins',sans-serif] font-semibold text-[32px] md:text-[36px] text-[#F2EDE9] mb-3 tracking-normal">
              User Control
            </h2>
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
              <div className="space-y-4 lg:flex-1 lg:max-w-[60%]">
                <p className="font-['Glacial_Indifference','DM_Sans','Poppins',system-ui,sans-serif] text-[18px] leading-[1.6] text-[#D8D3D0] max-w-[70ch]">
                  ARIA’s functionality may require permissions such as microphone, location, motion sensors, and notifications. Users remain in control of these permissions through their device settings.
                </p>
                <p className="font-['Glacial_Indifference','DM_Sans','Poppins',system-ui,sans-serif] text-[18px] leading-[1.6] text-[#D8D3D0] max-w-[70ch]">
                  ARIA will not treat permission to use one feature as permission to collect unrelated information.
                </p>
              </div>
              <div className="w-full lg:w-[360px] lg:flex-shrink-0">
                <div className="w-full bg-surface-container border border-outline-variant/30 rounded-xl overflow-hidden">
                  <div className="divide-y divide-outline-variant/30">
                    {[
                      { icon: 'mic', label: 'Microphone' },
                      { icon: 'location_on', label: 'Location' },
                      { icon: 'sensors', label: 'Motion Sensors' },
                      { icon: 'notifications_active', label: 'Notifications' },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-[#5C1A24]/30 border border-[#5C1A24]/50 flex items-center justify-center">
                            <span className="material-symbols-outlined text-[#ffb2b8] text-[18px]">{item.icon}</span>
                          </div>
                          <span className="font-['Poppins',sans-serif] font-medium text-[15px] text-[#F2EDE9]">{item.label}</span>
                        </div>
                        <div className="w-10 h-6 bg-primary rounded-full relative" aria-hidden="true">
                          <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-[#F2EDE9] rounded-full"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="px-4 py-2 bg-surface-container-high text-center">
                    <p className="text-[12px] text-[#D8D3D0] font-['Glacial_Indifference','DM_Sans','Poppins',system-ui,sans-serif]">Illustration of device permission settings.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Responsible AI */}
          <section className="py-8 md:py-12 border-b border-outline-variant/30" aria-labelledby="responsible-ai">
            <h2 id="responsible-ai" className="font-['Poppins',sans-serif] font-semibold text-[32px] md:text-[36px] text-[#F2EDE9] mb-3 tracking-normal">
              Responsible AI
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              <p className="font-['Glacial_Indifference','DM_Sans','Poppins',system-ui,sans-serif] text-[18px] leading-[1.6] text-[#D8D3D0]">
                ARIA’s AI-assisted detection is not infallible. False positives and false negatives are possible.
              </p>
              <p className="font-['Glacial_Indifference','DM_Sans','Poppins',system-ui,sans-serif] text-[18px] leading-[1.6] text-[#D8D3D0]">
                To improve reliability, ARIA combines multiple signals—including voice, movement, and contextual information—rather than relying on a single indicator wherever possible. Our models and thresholds will be continuously tested and validated as the product develops.
              </p>
            </div>
          </section>

          {/* Known Limitations */}
          <section className="py-8 md:py-12 border-b border-outline-variant/30" aria-labelledby="known-limitations">
            <h2 id="known-limitations" className="font-['Poppins',sans-serif] font-semibold text-[32px] md:text-[36px] text-[#F2EDE9] mb-3 tracking-normal">
              Known Limitations
            </h2>
            <p className="font-['Glacial_Indifference','DM_Sans','Poppins',system-ui,sans-serif] text-[18px] text-[#D8D3D0] mb-6 max-w-[70ch]">
              ARIA’s ability to detect and respond to an emergency can be affected by:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3 w-full">
              {[
                'Poor network connectivity',
                'Low battery or powered-off devices',
                'Sensor or GPS limitations',
                'Device/OS restrictions',
                'Disabled permissions',
                'Incorrect AI predictions',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <span className="text-[#6B6B6B] text-[18px] leading-[1.6] mt-0.5" aria-hidden="true">—</span>
                  <span className="font-['Glacial_Indifference','DM_Sans','Poppins',system-ui,sans-serif] text-[18px] leading-[1.6] text-[#D8D3D0] whitespace-nowrap lg:whitespace-nowrap">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* ARIA Does Not Replace Emergency Services */}
          <section className="py-8 md:py-12" aria-labelledby="disclaimer">
            <div className="w-full bg-[#49131C] rounded-xl p-8 md:p-10 relative overflow-hidden border-l-[4px] border-[#ffb2b8]/70">
              <div className="flex items-start gap-4 mb-5">
                <div className="w-10 h-10 rounded-full bg-[#5C1A24] flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-[#ffb2b8] text-[22px]" aria-hidden="true">warning</span>
                </div>
                <h2 id="disclaimer" className="font-['Poppins',sans-serif] font-semibold text-[24px] md:text-[28px] text-[#F2EDE9] leading-[1.3]">
                  ARIA Does Not Replace Emergency Services
                </h2>
              </div>
              <div className="space-y-4 pl-0 md:pl-14">
                <p className="font-['Glacial_Indifference','DM_Sans','Poppins',system-ui,sans-serif] text-[18px] leading-[1.6] text-[#D8D3D0] max-w-[75ch]">
                  ARIA is an assistance layer, not a replacement for emergency responders.
                </p>
                <p className="font-['Glacial_Indifference','DM_Sans','Poppins',system-ui,sans-serif] text-[18px] leading-[1.6] text-[#D8D3D0] max-w-[75ch]">
                  ARIA cannot guarantee that every emergency will be detected or that an emergency response will always be successful. Users should continue to rely on official emergency services and established safety procedures whenever necessary.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Closing principle band */}
        <section className="w-full bg-cream text-surface py-14">
          <div className="max-w-[1200px] mx-auto px-6 md:px-10 text-center">
            <h2 className="font-['Poppins',sans-serif] text-[28px] md:text-[36px] lg:text-[40px] font-semibold text-[#0C0A0B] mb-0 leading-[1.15]" style={{ textWrap: 'balance' }}>
              Our principle:{' '}
              <span className="text-burgundy">Collect less.</span>{' '}
              <span className="text-burgundy">Protect better.</span>{' '}
              Give users control.
            </h2>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
