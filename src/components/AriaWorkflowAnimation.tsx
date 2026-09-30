import React from 'react';

/**
 * Animated ARIA intelligent-pipeline diagram used on the How ARIA Works page.
 * CSS keyframes for this component live in src/index.css (see "ARIA workflow animation").
 */
export const AriaWorkflowAnimation: React.FC = () => {
  return (
      <div className="w-full min-w-[1000px] max-w-full h-auto min-h-[340px] md:min-h-[500px]" role="img" aria-label="Animated diagram: six safety signals converge into the ARIA decision core, which runs through the Detect, Understand, Assess, Alert and Assist stages before dispatching responders">
      <svg className="aria-workflow-anim" height="100%" style={{ background: 'transparent', fontFamily: "'Poppins', sans-serif" }} viewBox="0 0 1100 520" width="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>

      <linearGradient id="burgundyGrad" x1="0%" x2="100%" y1="0%" y2="0%">
      <stop offset="0%" stopColor="#E2847A"></stop>
      <stop offset="50%" stopColor="#9C2D41"></stop>
      <stop offset="100%" stopColor="#5C1A24"></stop>
      </linearGradient>
      <filter height="140%" id="subtleGlow" width="140%" x="-20%" y="-20%">
      <feGaussianBlur result="blur" stdDeviation="6"></feGaussianBlur>
      <feComposite in="SourceGraphic" in2="blur" operator="over"></feComposite>
      </filter>
      <marker id="arrowBurgundy" markerHeight="6" markerWidth="6" orient="auto-start-reverse" refX="6" refY="5" viewBox="0 0 10 10">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#5C1A24"></path>
      </marker>
      </defs>




      <rect fill="#FFFFFF" height="500" rx="20" stroke="#EAE5E3" strokeWidth="1.5" width="1080" x="10" y="10"></rect>

      <text fill="#9C2D41" fontSize="11" fontWeight="600" letterSpacing="1.5" x="40" y="44">INTELLIGENT PIPELINE — REAL-TIME PROCESSING LOOP</text>
      <line stroke="#F3EFEF" strokeWidth="1" x1="40" x2="1060" y1="56" y2="56"></line>



      <g className="part-a-group">


      <path className="draw-line line-1" d="M 280 105 C 440 105, 520 230, 640 255" fill="none" stroke="#E2847A" strokeLinecap="round" strokeWidth="2.5"></path>

      <path className="draw-line line-2" d="M 280 167 C 430 167, 520 240, 640 257" fill="none" stroke="#CC5C60" strokeLinecap="round" strokeWidth="2.5"></path>

      <path className="draw-line line-3" d="M 280 230 C 420 230, 520 255, 640 260" fill="none" stroke="#B83F4E" strokeLinecap="round" strokeWidth="2.5"></path>

      <path className="draw-line line-4" d="M 280 295 C 420 295, 520 265, 640 260" fill="none" stroke="#9C2D41" strokeLinecap="round" strokeWidth="2.5"></path>

      <path className="draw-line line-5" d="M 280 357 C 430 357, 520 280, 640 263" fill="none" stroke="#7A1D2B" strokeLinecap="round" strokeWidth="2.5"></path>

      <path className="draw-line line-6" d="M 280 420 C 440 420, 520 290, 640 265" fill="none" stroke="#5C1A24" strokeLinecap="round" strokeWidth="2.5"></path>


      <g className="input-item-1" transform="translate(40, 80)">
      <rect fill="#FAF7F6" height="48" rx="10" stroke="#E2847A" strokeWidth="1.5" width="230"></rect>
      <circle cx="28" cy="24" fill="#FDF1EF" r="14"></circle>

      <path d="M 20 24 L 20 24 M 24 20 L 24 28 M 28 17 L 28 31 M 32 21 L 32 27 M 36 24 L 36 24" stroke="#E2847A" strokeLinecap="round" strokeWidth="2"></path>
      <text fill="#2E2829" fontSize="13" fontWeight="600" x="52" y="24">Voice Analysis</text>
      <text fill="#756A6C" fontSize="9.5" x="52" y="38">Acoustic stress &amp; tone</text>
      <circle cx="220" cy="24" fill="#E2847A" r="3.5"></circle>
      </g>

      <g className="input-item-2" transform="translate(40, 143)">
      <rect fill="#FAF7F6" height="48" rx="10" stroke="#CC5C60" strokeWidth="1.5" width="230"></rect>
      <circle cx="28" cy="24" fill="#FBECED" r="14"></circle>

      <path d="M 22 28 C 22 28, 25 21, 29 21 C 33 21, 34 26, 35 28" fill="none" stroke="#CC5C60" strokeLinecap="round" strokeWidth="2"></path>
      <circle cx="30" cy="18" fill="#CC5C60" r="2"></circle>
      <text fill="#2E2829" fontSize="13" fontWeight="600" x="52" y="24">Motion Detection</text>
      <text fill="#756A6C" fontSize="9.5" x="52" y="38">Sudden jerk &amp; inertia</text>
      <circle cx="220" cy="24" fill="#CC5C60" r="3.5"></circle>
      </g>

      <g className="input-item-3" transform="translate(40, 206)">
      <rect fill="#FAF7F6" height="48" rx="10" stroke="#B83F4E" strokeWidth="1.5" width="230"></rect>
      <circle cx="28" cy="24" fill="#F8E7E9" r="14"></circle>

      <path d="M 22 24 A 6 6 0 1 1 34 24 A 6 6 0 0 1 22 24" fill="none" stroke="#B83F4E" strokeDasharray="3 2" strokeWidth="1.8"></path>
      <path d="M 33 20 L 35 24 L 31 24" fill="#B83F4E"></path>
      <text fill="#2E2829" fontSize="13" fontWeight="600" x="52" y="24">Rotation Detection</text>
      <text fill="#756A6C" fontSize="9.5" x="52" y="38">Free-fall &amp; angular flips</text>
      <circle cx="220" cy="24" fill="#B83F4E" r="3.5"></circle>
      </g>

      <g className="input-item-4" transform="translate(40, 269)">
      <rect fill="#FAF7F6" height="48" rx="10" stroke="#9C2D41" strokeWidth="1.5" width="230"></rect>
      <circle cx="28" cy="24" fill="#F5E3E6" r="14"></circle>

      <path d="M 28 17 C 25.5 17, 23.5 19, 23.5 21.5 C 23.5 25, 28 30, 28 30 C 28 30, 32.5 25, 32.5 21.5 C 32.5 19, 30.5 17, 28 17 Z" fill="none" stroke="#9C2D41" strokeWidth="1.8"></path>
      <circle cx="28" cy="21.5" fill="#9C2D41" r="1.5"></circle>
      <text fill="#2E2829" fontSize="13" fontWeight="600" x="52" y="24">Contextual Signals</text>
      <text fill="#756A6C" fontSize="9.5" x="52" y="38">Route anomaly &amp; time</text>
      <circle cx="220" cy="24" fill="#9C2D41" r="3.5"></circle>
      </g>

      <g className="input-item-5" transform="translate(40, 332)">
      <rect fill="#FAF7F6" height="48" rx="10" stroke="#7A1D2B" strokeWidth="1.5" width="230"></rect>
      <circle cx="28" cy="24" fill="#EFE0E3" r="14"></circle>

      <path d="M 23 20 H 28 V 23 H 26 V 26 H 31 V 31 H 23 Z" fill="none" stroke="#7A1D2B" strokeWidth="1.8"></path>
      <circle cx="29" cy="22" fill="#7A1D2B" r="1.5"></circle>
      <text fill="#2E2829" fontSize="13" fontWeight="600" x="52" y="24">Risk Fusion</text>
      <text fill="#756A6C" fontSize="9.5" x="52" y="38">Confidence calibration</text>
      <circle cx="220" cy="24" fill="#7A1D2B" r="3.5"></circle>
      </g>

      <g className="input-item-6" transform="translate(40, 395)">
      <rect fill="#FAF7F6" height="48" rx="10" stroke="#5C1A24" strokeWidth="1.5" width="230"></rect>
      <circle cx="28" cy="24" fill="#E8D5D8" r="14"></circle>

      <path d="M 28 17 L 34 20 V 24 C 34 27.5, 28 31, 28 31 C 28 31, 22 27.5, 22 24 V 20 Z" fill="none" stroke="#5C1A24" strokeWidth="1.8"></path>
      <path d="M 26 24 L 27.5 25.5 L 30.5 22.5" fill="none" stroke="#5C1A24" strokeLinecap="round" strokeWidth="1.6"></path>
      <text fill="#2E2829" fontSize="13" fontWeight="600" x="52" y="24">Decision Engine</text>
      <text fill="#756A6C" fontSize="9.5" x="52" y="38">Verification threshold</text>
      <circle cx="220" cy="24" fill="#5C1A24" r="3.5"></circle>
      </g>

      <circle className="node-pulse-ring" cx="660" cy="260" fill="none" opacity="0.6" r="54" stroke="#9C2D41" strokeWidth="2.5"></circle>
      <circle className="node-pulse-ring" cx="660" cy="260" fill="none" opacity="0.4" r="76" stroke="#E2847A" strokeWidth="1.5" style={{ animationDelay: '0.15s' }}></circle>
      <text fill="#5C1A24" fontSize="11" fontWeight="600" letterSpacing="1" textAnchor="middle" x="660" y="342">ARIA DECISION CORE</text>
      <text fill="#756A6C" fontSize="9.5" textAnchor="middle" x="660" y="358">Multi-Modal Signal Convergence</text>
      </g>




      <rect fill="#0C0A0B" filter="url(#subtleGlow)" height="295" rx="24" width="280" x="520" y="105"></rect>
      <rect fill="#140F11" height="295" rx="24" stroke="#5C1A24" strokeWidth="2" width="280" x="520" y="105"></rect>

      <line stroke="#251A1D" strokeWidth="1" x1="540" x2="780" y1="135" y2="135"></line>
      <circle cx="550" cy="124" fill="#E2847A" r="3"></circle>
      <circle cx="560" cy="124" fill="#9C2D41" r="3"></circle>
      <circle cx="570" cy="124" fill="#5C1A24" r="3"></circle>
      <text fill="#B3A2A5" fontFamily="sans-serif" fontSize="9" textAnchor="end" x="770" y="127">ARIA OS • ACTIVE</text>



      <g className="part-b-group">

      <g transform="translate(660, 225)">

      <circle cx="0" cy="0" fill="#1E1417" r="44" stroke="#3A2127" strokeWidth="1"></circle>

      <path d="M -16 26 C -16 16, -9 11, 0 11 C 9 11, 16 16, 16 26" fill="none" stroke="#F1EAE8" strokeLinecap="round" strokeWidth="2"></path>
      <circle cx="0" cy="0" fill="none" r="8" stroke="#F1EAE8" strokeWidth="2"></circle>

      <rect fill="#201518" height="22" rx="3" stroke="#E2847A" strokeWidth="1.8" width="14" x="11" y="2"></rect>

      <line stroke="#E2847A" strokeWidth="1.2" x1="14" x2="22" y1="7" y2="7"></line>
      <line stroke="#E2847A" strokeWidth="1.2" x1="14" x2="20" y1="11" y2="11"></line>
      </g>


      <g className="b-stage-detect">
      <circle cx="678" cy="235" fill="none" r="16" stroke="#E2847A" strokeDasharray="2 3" strokeWidth="2"></circle>
      <circle cx="678" cy="235" fill="none" opacity="0.6" r="28" stroke="#E2847A" strokeWidth="1.8"></circle>
      <circle cx="678" cy="235" fill="none" opacity="0.3" r="42" stroke="#E2847A" strokeWidth="1.2"></circle>

      <path d="M 698 227 Q 706 235 698 243" fill="none" stroke="#E2847A" strokeLinecap="round" strokeWidth="2"></path>
      <path d="M 704 222 Q 714 235 704 248" fill="none" opacity="0.7" stroke="#E2847A" strokeLinecap="round" strokeWidth="1.5"></path>
      </g>


      <g className="b-stage-understand">
      <circle className="radar-spin" cx="660" cy="225" fill="none" r="48" stroke="#CC5C60" strokeDasharray="16 8" strokeWidth="1.5"></circle>

      <line className="radar-spin" stroke="#E2847A" strokeLinecap="round" strokeWidth="2" x1="660" x2="708" y1="225" y2="225"></line>
      <circle cx="660" cy="177" fill="#E2847A" r="3"></circle>
      <circle cx="708" cy="225" fill="#CC5C60" r="3"></circle>
      <circle cx="660" cy="273" fill="#9C2D41" r="3"></circle>
      <circle cx="612" cy="225" fill="#E2847A" r="3"></circle>
      </g>


      <g className="b-stage-assess" transform="translate(660, 225)">

      <path d="M -34 16 A 38 38 0 1 1 34 16" fill="none" stroke="#2D1A1F" strokeLinecap="round" strokeWidth="6"></path>

      <path className="meter-gauge-fill" d="M -34 16 A 38 38 0 1 1 34 16" fill="none" stroke="url(#burgundyGrad)" strokeLinecap="round" strokeWidth="6"></path>

      <rect fill="#5C1A24" height="20" rx="6" stroke="#E2847A" strokeWidth="1" width="48" x="-24" y="-38"></rect>
      <text fill="#FFFFFF" fontSize="10" fontWeight="700" textAnchor="middle" x="0" y="-24">86 / HIGH</text>
      </g>


      <g className="b-stage-alert">

      <circle cx="660" cy="180" fill="#5C1A24" opacity="0.4" r="22"></circle>

      <g className="bell-shake">
      <path d="M 654 186 C 654 189, 666 189, 666 186 M 651 184 L 669 184 C 668 181, 667 176, 667 172 C 667 167, 664 164, 660 164 C 656 164, 653 167, 653 172 C 653 176, 652 181, 651 184 Z" fill="#FFFFFF" stroke="#E2847A" strokeWidth="1.8"></path>
      </g>

      <circle className="alert-ping" cx="678" cy="166" fill="#E2847A" r="8"></circle>
      <circle cx="678" cy="166" fill="#E2847A" r="4.5"></circle>
      </g>


      <g className="b-stage-assist">

      <line className="assist-beam" stroke="#E2847A" strokeDasharray="6 4" strokeLinecap="round" strokeWidth="3" x1="675" x2="880" y1="235" y2="235"></line>

      <g transform="translate(880, 205)">
      <rect fill="#FAF5F6" height="60" rx="12" stroke="#5C1A24" strokeWidth="1.8" width="160"></rect>

      <circle cx="28" cy="30" fill="#F7E6E8" r="16"></circle>
      <path d="M 28 20 L 34 23 V 28 C 34 32, 28 36, 28 36 C 28 36, 22 32, 22 28 V 23 Z" fill="#9C2D41"></path>
      <path d="M 25 28 L 27 30 L 31 26" fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="1.5"></path>
      <text fill="#2E2829" fontSize="11" fontWeight="700" x="52" y="27">Dispatched</text>
      <text fill="#756A6C" fontSize="9" x="52" y="42">Contacts &amp; SOS Network</text>
      <circle cx="146" cy="30" fill="#28A745" r="4"></circle>
      </g>
      </g>


      <g transform="translate(660, 318)">
      <rect fill="#241418" height="26" rx="13" stroke="#4F1E27" strokeWidth="1" width="170" x="-85" y="-12"></rect>

      <text className="b-stage-detect" fill="#E2847A" fontSize="12" fontWeight="600" letterSpacing="1" textAnchor="middle" x="0" y="5">1. DETECT</text>

      <text className="b-stage-understand" fill="#E2847A" fontSize="12" fontWeight="600" letterSpacing="1" textAnchor="middle" x="0" y="5">2. UNDERSTAND</text>

      <text className="b-stage-assess" fill="#E2847A" fontSize="12" fontWeight="600" letterSpacing="1" textAnchor="middle" x="0" y="5">3. ASSESS</text>

      <text className="b-stage-alert" fill="#E2847A" fontSize="12" fontWeight="600" letterSpacing="1" textAnchor="middle" x="0" y="5">4. ALERT</text>

      <text className="b-stage-assist" fill="#E2847A" fontSize="12" fontWeight="600" letterSpacing="1" textAnchor="middle" x="0" y="5">5. ASSIST</text>
      </g>

      <text fill="#B3A2A5" fontSize="10" textAnchor="middle" x="660" y="354">Automated Multi-Tier Protective Action</text>
      </g>



      <g transform="translate(190, 465)">

      <g className="pill-step-detect" transform="translate(0, 0)">
      <rect fill="#FAF6F6" height="28" rx="14" stroke="#E2847A" strokeWidth="1.2" width="130"></rect>
      <circle cx="16" cy="14" fill="#E2847A" r="4"></circle>
      <text fill="#2E2829" fontSize="10.5" fontWeight="600" x="28" y="18">1. Detect</text>
      </g>

      <path d="M 136 14 L 144 14" stroke="#D8CBCD" strokeLinecap="round" strokeWidth="1.5"></path>

      <g className="pill-step-understand" transform="translate(150, 0)">
      <rect fill="#FAF6F6" height="28" rx="14" stroke="#CC5C60" strokeWidth="1.2" width="130"></rect>
      <circle cx="16" cy="14" fill="#CC5C60" r="4"></circle>
      <text fill="#2E2829" fontSize="10.5" fontWeight="600" x="28" y="18">2. Understand</text>
      </g>

      <path d="M 286 14 L 294 14" stroke="#D8CBCD" strokeLinecap="round" strokeWidth="1.5"></path>

      <g className="pill-step-assess" transform="translate(300, 0)">
      <rect fill="#FAF6F6" height="28" rx="14" stroke="#B83F4E" strokeWidth="1.2" width="130"></rect>
      <circle cx="16" cy="14" fill="#B83F4E" r="4"></circle>
      <text fill="#2E2829" fontSize="10.5" fontWeight="600" x="28" y="18">3. Assess</text>
      </g>

      <path d="M 436 14 L 444 14" stroke="#D8CBCD" strokeLinecap="round" strokeWidth="1.5"></path>

      <g className="pill-step-alert" transform="translate(450, 0)">
      <rect fill="#FAF6F6" height="28" rx="14" stroke="#9C2D41" strokeWidth="1.2" width="130"></rect>
      <circle cx="16" cy="14" fill="#9C2D41" r="4"></circle>
      <text fill="#2E2829" fontSize="10.5" fontWeight="600" x="28" y="18">4. Alert</text>
      </g>

      <path d="M 586 14 L 594 14" stroke="#D8CBCD" strokeLinecap="round" strokeWidth="1.5"></path>

      <g className="pill-step-assist" transform="translate(600, 0)">
      <rect fill="#FAF6F6" height="28" rx="14" stroke="#5C1A24" strokeWidth="1.2" width="130"></rect>
      <circle cx="16" cy="14" fill="#5C1A24" r="4"></circle>
      <text fill="#2E2829" fontSize="10.5" fontWeight="600" x="28" y="18">5. Assist</text>
      </g>
      </g>
      </svg>
      </div>
  );
};

export default AriaWorkflowAnimation;
