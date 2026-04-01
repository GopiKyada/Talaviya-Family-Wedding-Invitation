import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  MapPin,
  Calendar,
  Volume2,
  VolumeX,
  Clock,
  Phone,
  Navigation,
  ChevronDown,
  Flower2,
  Sparkles,
} from "lucide-react";

/**
 * તળાવીયા પરિવાર - શુભ વિવાહ નિમંત્રણ
 * Royal Emerald Green & Champagne Gold Theme
 * Updated Typography: Hind Vadodara & Montserrat (Minimal Style)
 */

const App = () => {
  const [loading, setLoading] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const audioRef = useRef(null);
  const toggleAudio = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play().catch((e) => console.log("Autoplay blocked"));
      } else {
        audioRef.current.pause();
      }
      setIsMuted(!isMuted);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#022C22] flex flex-col items-center justify-center z-50">
        <style>
          {`
            @import url('https://fonts.googleapis.com/css2?family=Hind+Vadodara:wght@300;400;500;600;700&family=Montserrat:wght@100;200;300;400;500;600&display=swap');
            body { font-family: 'Montserrat', 'Hind Vadodara', sans-serif; }
            .font-gujarati { font-family: 'Hind Vadodara', sans-serif; }
            .font-english { font-family: 'Montserrat', sans-serif; }
          `}
        </style>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="relative w-32 h-32"
        >
          <div className="absolute inset-0 border-4 border-dashed border-[#D4AF37] rounded-full opacity-30"></div>
          <Flower2 className="w-full h-full text-[#D4AF37]" strokeWidth={1} />
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 text-[#D4AF37] font-english tracking-[0.4em] text-sm uppercase font-light"
        >
          ॥ શુભ વિવાહ ॥
        </motion.p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFCF7] text-[#022C22] font-english selection:bg-[#D4AF37] selection:text-white overflow-x-hidden">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Hind+Vadodara:wght@300;400;500;600;700&family=Montserrat:wght@100;200;300;400;500;600&display=swap');
          body { font-family: 'Montserrat', 'Hind Vadodara', sans-serif; }
          .font-gujarati { font-family: 'Hind Vadodara', sans-serif; }
          .font-english { font-family: 'Montserrat', sans-serif; }
          h1, h2, h3, h4 { letter-spacing: -0.02em; }
        `}
      </style>

      <audio
        ref={audioRef}
        loop
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
      />

      {/* Floating Audio Control */}
      <div className="fixed top-4 right-4 md:top-6 md:right-6 z-40">
        <button
          onClick={toggleAudio}
          className="p-3 bg-[#022C22] text-[#D4AF37] rounded-full border border-[#D4AF37]/50 shadow-xl hover:scale-110 transition-transform"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>

      {/* 1. Hero Section - Added pt-20 to avoid touching the top */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#022C22] text-center px-4 pt-20 pb-10">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]"></div>
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bg-[#D4AF37] rounded-full w-1 h-1"
              animate={{
                y: [0, -1000],
                opacity: [0, 0.8, 0],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 6 + Math.random() * 8,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
              style={{ left: Math.random() * 100 + "%", bottom: "-10px" }}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="z-10 w-full"
        >
          <h2 className="text-[#D4AF37] text-xl md:text-3xl font-gujarati mb-12 md:mb-20 tracking-[0.2em] px-2 font-light">
            ॥ શ્રી ગણેશાય નમઃ ॥
          </h2>
          <h1 className="text-6xl md:text-9xl font-bold text-[#D4AF37] mb-12 md:mb-24 tracking-tighter drop-shadow-2xl font-gujarati leading-tight">
            શુભવિવાહ
          </h1>

          <div className="max-w-2xl mx-auto border-y border-[#D4AF37]/30 py-6 md:py-8 mb-6 md:mb-8 relative mx-4">
            <div className="absolute -top-1 -left-1 text-[#D4AF37] opacity-40">
              <Sparkles size={16} />
            </div>
            <div className="absolute -bottom-1 -right-1 text-[#D4AF37] opacity-40">
              <Sparkles size={16} />
            </div>
            <p className="text-[#D4AF37] italic text-base md:text-xl leading-relaxed font-gujarati px-2 font-light opacity-80">
              "વક્રતુણ્ડ મહાકાય સૂર્યકોટિ સમપ્રભ।
              <br />
              નિર્વિઘ્નં કુરુ મે દેવ સર્વકાર્યેશુ સર્વદા॥"
            </p>
          </div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
            className="text-[#D4AF37] opacity-50 flex flex-col items-center gap-3 cursor-pointer mt-8 md:mt-12 group"
            onClick={() =>
              window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
            }
          >
            <span className="text-[10px] uppercase font-english tracking-[0.5em] group-hover:opacity-100 transition-opacity">
              Scroll to Begin
            </span>
            <ChevronDown size={20} />
          </motion.div>
        </motion.div>
      </section>

      {/* 2. Couple Intro Section */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-white relative border-b border-gray-50 shadow-inner">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {/* Couple 1 */}
          <motion.div
            whileInView={{ opacity: 1, scale: 1 }}
            initial={{ opacity: 0, scale: 0.95 }}
            viewport={{ once: true }}
            className="bg-[#F2F6F3] border border-[#022C22]/5 p-8 md:p-12 rounded-[2.5rem] md:rounded-[4rem] text-center relative group shadow-sm hover:shadow-2xl transition-all duration-500"
          >
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#022C22] text-[#D4AF37] p-3 md:p-4 rounded-full border-4 border-white shadow-lg">
              <Heart size={20} className="md:w-6 md:h-6" fill="currentColor" />
            </div>
            <h3 className="text-4xl md:text-5xl font-semibold text-[#022C22] mb-2 md:mb-3 font-gujarati tracking-tight">
              ચિ. શિવાંગી
            </h3>
            <p className="text-[#D4AF37] font-english font-medium mb-6 md:mb-8 uppercase tracking-[0.3em] text-[10px] md:text-xs opacity-70">
              Daughter of Nita & Ashokbhai
            </p>
            <div className="h-px w-20 md:w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mb-6 md:mb-8 opacity-40"></div>
            <h3 className="text-4xl md:text-5xl font-semibold text-[#022C22] mb-6 md:mb-8 font-gujarati tracking-tight">
              ચિ. હિતેન
            </h3>
            <div className="inline-flex items-center gap-3 px-6 md:px-8 py-2 md:py-3 bg-[#022C22] text-[#D4AF37] rounded-full font-english font-medium shadow-xl border border-[#D4AF37]/30 text-xs md:text-sm tracking-widest uppercase">
              <Calendar size={14} />
              <span>FRI, 01-05-2026</span>
            </div>
          </motion.div>

          {/* Couple 2 */}
          <motion.div
            whileInView={{ opacity: 1, scale: 1 }}
            initial={{ opacity: 0, scale: 0.95 }}
            viewport={{ once: true }}
            className="bg-[#F2F6F3] border border-[#022C22]/5 p-8 md:p-12 rounded-[2.5rem] md:rounded-[4rem] text-center relative group shadow-sm hover:shadow-2xl transition-all duration-500"
          >
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#022C22] text-[#D4AF37] p-3 md:p-4 rounded-full border-4 border-white shadow-lg">
              <Heart size={20} className="md:w-6 md:h-6" fill="currentColor" />
            </div>
            <h3 className="text-4xl md:text-5xl font-semibold text-[#022C22] mb-2 md:mb-3 font-gujarati tracking-tight">
              ચિ. નિખિલ
            </h3>
            <p className="text-[#D4AF37] font-english font-medium mb-6 md:mb-8 uppercase tracking-[0.3em] text-[10px] md:text-xs opacity-70">
              Son of Nita & Ashokbhai
            </p>
            <div className="h-px w-20 md:w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mb-6 md:mb-8 opacity-40"></div>
            <h3 className="text-4xl md:text-5xl font-semibold text-[#022C22] mb-6 md:mb-8 font-gujarati tracking-tight">
              ચિ. મનાલી
            </h3>
            <div className="inline-flex items-center gap-3 px-6 md:px-8 py-2 md:py-3 bg-[#022C22] text-[#D4AF37] rounded-full font-english font-medium shadow-xl border border-[#D4AF37]/30 text-xs md:text-sm tracking-widest uppercase">
              <Calendar size={14} />
              <span>SUN, 03-05-2026</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Invitation Message Section */}
      <section className="py-16 md:py-24 bg-[#022C22] text-[#D4AF37] relative overflow-hidden text-center px-4 md:px-6">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto z-10 relative"
        >
          <h2 className="text-4xl md:text-6xl font-gujarati mb-8 md:mb-12 tracking-wide text-white font-light">
            મંગલ પરિણય
          </h2>
          <p className="text-lg md:text-2xl leading-relaxed mb-8 md:mb-10 font-gujarati italic text-white/80 px-2 font-light">
            સહર્ષ ખુશાલી સાથે જણાવવાનું કે અમારા કુળદેવી
            <br />
            <span className="text-4xl md:text-7xl block my-6 md:my-10 font-bold text-[#D4AF37] drop-shadow-[0_0_20px_rgba(212,175,55,0.3)] font-gujarati">
              શ્રી ખોડિયાર માતાજી
            </span>
            ની અસીમ કૃપાથી ગામ પાંચિયાવદર નિવાસી
          </p>
          <div className="max-w-3xl mx-auto bg-gradient-to-b from-white/10 to-transparent p-8 md:p-14 rounded-[2rem] md:rounded-[3rem] border border-white/10 shadow-2xl backdrop-blur-md mx-2 md:mx-auto">
            <p className="text-2xl md:text-4xl font-semibold leading-tight text-white mb-4 md:mb-6 px-2 font-gujarati">
              અ. સૌ. નિતાબેન તથા શ્રી અશોકભાઈ વલ્લભભાઈ તળાવીયા
            </p>
            <div className="h-px w-16 md:w-20 bg-[#D4AF37] mx-auto mb-4 md:mb-6 opacity-30"></div>
            <p className="text-[10px] md:text-xs uppercase tracking-[0.6em] text-[#D4AF37] font-english font-medium opacity-60">
              Cordial Invitation
            </p>
          </div>
        </motion.div>
      </section>

      {/* 4. Wedding Details Section */}
      <section className="py-16 md:py-24 bg-[#FDFCF7] px-4 md:px-6">
        <div className="max-w-5xl mx-auto space-y-8 md:space-y-12">
          <DetailBlock
            couple="ચિ. શિવાંગી & હિતેન"
            info="શિવરાજગઢ નિવાસી અ. સૌ. વૈશાલીબેન તથા વિઠ્ત્તલભાઈ કાનજીભાઈ વોરા ના સુપુત્ર"
            date="૦૧-૦૫-૨૦૨૬ • FRIDAY"
          />
          <div className="flex justify-center opacity-20">
            <Flower2 size={32} className="text-[#022C22] md:w-10 md:h-10" />
          </div>
          <DetailBlock
            couple="ચિ. નિખિલ & મનાલી"
            info="કેશવાળા નિવાસી અ. સૌ. નયનાબેન તથા બીપીનભાઈ ધીરુભાઈ વાડોદરિયા ની સુપુત્રી"
            date="૦૩-૦૫-૨૦૨૬ • SUNDAY"
          />
        </div>
      </section>

      {/* 5. Events Timeline */}
      <section className="py-16 md:py-24 bg-white px-4 border-y border-[#022C22]/5">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#022C22] mb-3 md:mb-4 font-gujarati">
            સુવર્ણ અવસરો
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-8 md:w-10 bg-[#D4AF37]/30"></div>
            <p className="text-[#D4AF37] font-english tracking-[0.5em] uppercase text-[9px] md:text-[10px] font-medium">
              Sacred Timeline
            </p>
            <div className="h-px w-8 md:w-10 bg-[#D4AF37]/30"></div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto grid gap-3 md:gap-4">
          <EventRow
            title="॥ ગીત ગુંજન ॥"
            date="૩૦-૦૪-૨૦૨૬ • ગુરુવાર"
            time="સાંજે ૭:૦૦ કલાકે"
            location="અમારા નિવાસ સ્થાને"
          />
          <EventRow
            title="॥ મંડપ મુહુર્ત ॥"
            date="૦૧-૦૫-૨૦૨૬ • શુક્રવાર"
            time="સવારે ૭:૦૦ કલાકે"
            location="રાધેશ્યામ વાડી (શિવાંગી)"
            highlight
          />
          <EventRow
            title="॥ જાન આગમન ॥"
            date="૦૧-૦૫-૨૦૨૬ • શુક્રવાર"
            time="સાંજે ૫:૦૦ કલાકે"
            location="રાધેશ્યામ વાડી ગોંડલ"
          />
          <EventRow
            title="॥ હસ્ત મેળાપ ॥"
            date="૦૧-૦૫-૨૦૨૬ • શુક્રવાર"
            time="સાંજે ૭:૦૦ કલાકે"
            location="રાધેશ્યામ વાડી ગોંડલ"
          />
          <EventRow
            title="॥ ભોજન સમારંભ ॥"
            date="૦૧-૦૫-૨૦૨૬ • શુક્રવાર"
            time="સાંજે ૭:૦૦ કલાકે"
            location="રાધેશ્યામ વાડી ગોંડલ"
          />
          <EventRow
            title="॥ રાસની રમઝટ ॥"
            date="૦૨-૦૫-૨૦૨૬ • શનિવાર"
            time="સાંજે ૯:૦૦ કલાકે"
            location="ખોડિયાર મંદિર પાંચિયાવદર"
          />
          <EventRow
            title="॥ મંડપ મુહુર્ત ॥"
            date="૦૨-૦૫-૨૦૨૬ • શનિવાર"
            time="બપોરે ૩:૦૦ કલાકે"
            location="અમારા નિવાસ સ્થાને (નિખિલ)"
          />
          <EventRow
            title="॥ જાન પ્રસ્થાન ॥"
            date="૦૩-૦૫-૨૦૨૬ • રવિવાર"
            time="બપોરે ૩:૩૦ કલાકે"
            location="પટેલ સમાજ કેશવાળા"
          />
          <EventRow
            title="॥ હસ્ત મેળાપ ॥"
            date="૦૩-૦૫-૨૦૨૬ • રવિવાર"
            time="સાંજે ૭:૩૦ કલાકે"
            location="પટેલ સમાજ કેશવાળા"
          />
        </div>
      </section>

      {/* 6. Family Section - Redesigned with 80% Width Quotes */}
      <section className="py-16 md:py-24 bg-[#022C22] text-[#D4AF37] px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-20">
            <h2 className="text-4xl md:text-7xl font-light text-white mb-4 md:mb-6 tracking-tight font-gujarati">
              પરિવારની યાદી
            </h2>
            <div className="flex justify-center gap-1 opacity-40">
              <div className="w-2 h-2 rounded-full bg-[#D4AF37]"></div>
              <div className="w-12 h-2 rounded-full bg-[#D4AF37]"></div>
            </div>
          </div>

          {/* Top Lists Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-16 mb-16 md:mb-24">
            <FamilyCol
              title="!! વહાલ વરસાવતા વડીલો !!"
              members={[
                "સ્વ. વલ્લભભાઈ તળાવીયા",
                "શ્રી રળીયાતબેન તળાવીયા",
                "શ્રી વિરજીભાઈ તળાવીયા",
                "શ્રી કાંતાબેન તળાવીયા",
                "શ્રી ધીરુભાઈ તળાવીયા",
                "શ્રી દુર્ગાબેન તળાવીયા",
                "શ્રી અશોકભાઈ તળાવીયા",
                "શ્રી નિતાબેન તળાવીયા",
                "શ્રી અનિલભાઈ તળાવીયા",
                "શ્રી દક્ષાબેન અનિલભાઈ તળાવીયા",
                "શ્રી નિતિનભાઈ તળાવીયા",
                "શ્રી શિલ્પાબેન નિતિનભાઈ તળાવીયા",
                "શ્રી ધર્મેશભાઈ તળાવીયા",
                "શ્રી કિરણબેન ધર્મેશભાઈ તળાવીયા",
                "શ્રી કમલેશભાઈ તળાવીયા",
                "શ્રી રિંકલબેન કમલેશભાઈ તળાવીયા",
                "શ્રી પ્રકાશભાઈ ધીરુભાઈ તળાવીયા",
              ]}
            />

            <FamilyCol
              title="!! દર્શનાભિલાષી !!"
              members={[
                "શ્રી ક્રિશ તળાવીયા",
                "શ્રી મોહિત તળાવીયા",
                "શ્રી ધ્રુવ તળાવીયા",
                "શ્રી શ્યામ તળાવીયા",
                "શ્રી જિયાન તળાવીયા",
              ]}
            />

            <div className="space-y-10 md:space-y-16">
              <FamilyCol
                title="!! મોસાળ પક્ષ !!"
                members={[
                  "શ્રી ભરતભાઈ વઘાસીયા (સુલતાનપુર)",
                  "શ્રી ધર્મેશભાઈ વઘાસીયા (સુલતાનપુર)",
                  "લક્ષિત, ઋત્વિક, જશ",
                ]}
              />
              <FamilyCol
                title="!! ભાણેજ પક્ષ !!"
                members={["શ્રી વિરાજ દિનેશભાઈ ગજેરા"]}
              />
            </div>
          </div>

          {/* Emotional Quotes Section - Minimal aesthetics */}
          <div className="max-w-[95%] md:max-w-[80%] mx-auto space-y-10 md:space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 md:p-16 border border-white/10 rounded-[2rem] md:rounded-[3rem] bg-gradient-to-br from-white/5 to-transparent backdrop-blur-md shadow-2xl text-center"
            >
              <h4 className="text-2xl md:text-3xl font-medium mb-6 md:mb-10 text-white border-b border-[#D4AF37]/20 pb-4 md:pb-6 flex items-center justify-center gap-4 font-gujarati">
                <Sparkles size={20} className="text-[#D4AF37] opacity-50" /> !!
                કલરવ !!{" "}
                <Sparkles size={20} className="text-[#D4AF37] opacity-50" />
              </h4>
              <p className="text-xl md:text-3xl leading-relaxed italic text-white/70 mb-8 md:mb-12 font-gujarati px-2 md:px-10 font-light">
                "કૃષ્ણા વિના વૃંદાવન સૂનું, ખળખળતા નીર વગર નદી સૂની, કોયલના
                ટહુકાર વગર વનરાઈ સૂની, મોરના ટહુકાર વગર મેઘગર્જના સૂની, આપના
                આગમન વગર અમારો અવસર સૂનો,"
              </p>
              <p className="text-[#D4AF37] font-english font-medium text-[10px] md:text-xs uppercase tracking-[0.4em] leading-loose opacity-60">
                દ્રષ્ટિ • નિયતિ • રૂતાંશી • વિહા • મીરાલી • કાવ્યા • જીયા •
                ધ્યાની • ગ્રીવા
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 md:p-16 border border-white/10 rounded-[2rem] md:rounded-[3rem] bg-gradient-to-br from-white/5 to-transparent backdrop-blur-md shadow-2xl text-center"
            >
              <h4 className="text-2xl md:text-3xl font-medium mb-6 md:mb-10 text-white border-b border-[#D4AF37]/20 pb-4 md:pb-6 font-gujarati">
                !! વહાલી પુત્રવધુ !!
              </h4>
              <p className="text-xl md:text-3xl leading-relaxed text-white/70 italic font-gujarati opacity-90 px-2 md:px-10 font-light">
                "બાબુલના ઘરથી વિદાય લઈ સાસરીયુ શોભાવવા આવજે.. માતા પિતાના
                સંસ્કાર લઈ સૌને રીઝવવા આવજે.... વહુ તો સહુ બને પણ તું અમારી
                દીકરી બનીને આવજે..."
              </p>
              <div className="mt-8 md:mt-12 text-[#D4AF37] font-gujarati font-medium text-center md:text-right text-xl md:text-3xl px-4 italic opacity-90">
                - અ. સૌ. નિતાબેન અશોકભાઈ તળાવીયા
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. Venue Section */}
      <section className="py-16 md:py-24 bg-[#FDFCF7] px-4 md:px-6 border-b border-gray-100">
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-3xl md:text-5xl font-semibold text-[#022C22] mb-3 md:mb-4 tracking-tight px-2 font-gujarati">
            !! શુભ લગ્ન સ્થળ !!
          </h2>
          <div className="h-px w-16 md:w-20 bg-[#D4AF37]/30 mx-auto"></div>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <VenueBox
            host="શ્રી અશોકભાઈ વલ્લભભાઈ તળાવીયા"
            title="રાધેશ્યામ પટેલ વાડી - ગોંડલ"
            address="કોલેજ ચોક, યોગીનગર, ગોંડલ. જી. રાજકોટ"
            phone="99782 90471"
            mapLink="https://maps.google.com/?q=Radheshyam+Patel+Vadi+Gondal"
          />
          <VenueBox
            host="શ્રી બીપીનભાઈ વાડોદરિયા"
            title="પટેલ સમાજ - કેશવાળા"
            address="મુ. કેશવાળા તા. ગોંડલ જી. રાજકોટ"
            phone="63524 21376"
            mapLink="https://maps.google.com/?q=Patel+Samaj+Keshvala"
          />
        </div>
      </section>

      {/* 8. Final Section */}
      <section className="py-20 md:py-24 bg-[#022C22] text-center text-[#D4AF37] relative overflow-hidden">
        <div className="z-10 relative px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-7xl font-light text-white mb-3 md:mb-4 tracking-tighter font-gujarati">
              તળાવીયા પરિવાર
            </h2>
            <p className="text-lg md:text-xl font-english tracking-[0.4em] md:tracking-[0.6em] opacity-40 mb-6 md:mb-8 uppercase font-light">
              Awaiting your presence.
            </p>
            <div className="flex justify-center gap-6 md:gap-8">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [-15, 0, -15], scale: [1, 1.2, 1] }}
                  transition={{
                    repeat: Infinity,
                    duration: 3.5,
                    delay: i * 0.8,
                  }}
                >
                  <Heart
                    fill="#D4AF37"
                    size={24}
                    className="md:w-8 md:h-8 opacity-40"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Floating Petals Animation */}
        <div className="absolute inset-0 pointer-events-none opacity-30">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-[#D4AF37]"
              initial={{ y: -50, x: Math.random() * 100 + "%" }}
              animate={{
                y: "115vh",
                rotate: 720,
                x: Math.random() * 80 - 40 + "%",
              }}
              transition={{
                duration: 18 + Math.random() * 12,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            >
              <Flower2 size={14} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer Branding */}
      <footer className="py-6 md:py-8 bg-[#011C16] text-center px-4 border-t border-white/5">
        <p className="text-[#D4AF37]/50 text-[10px] md:text-xs tracking-[0.4em] uppercase mb-2 md:mb-3 font-english font-medium">
          Made with ❤️ by Dezin Valley
        </p>
        <p className="text-white/10 text-[8px] md:text-[9px] font-english tracking-[0.3em]">
          © 2026 TALAVIYA FAMILY • ALL RIGHTS RESERVED
        </p>
      </footer>
    </div>
  );
};

// --- Helper Components with minimal font styling ---

const DetailBlock = ({ couple, info, date }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white p-8 md:p-14 rounded-[2rem] md:rounded-[3.5rem] border border-[#022C22]/5 shadow-sm hover:shadow-xl transition-all duration-700 text-center relative overflow-hidden"
  >
    <div className="absolute top-0 left-0 w-1 md:w-1.5 h-full bg-[#D4AF37] opacity-20"></div>
    <h4 className="text-3xl md:text-5xl font-semibold text-[#022C22] mb-4 md:mb-6 tracking-tight font-gujarati">
      {couple}
    </h4>
    <p className="text-sm md:text-xl text-gray-500 mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed italic font-gujarati px-2 opacity-80">
      {info}
    </p>
    <div className="inline-block px-8 py-3 md:px-12 md:py-4 bg-[#022C22] text-[#D4AF37] rounded-xl md:rounded-2xl font-english font-medium text-lg md:text-xl shadow-2xl border border-[#D4AF37]/20 tracking-widest uppercase">
      {date}
    </div>
  </motion.div>
);

const EventRow = ({ title, date, time, location, highlight = false }) => (
  <motion.div
    whileInView={{ x: 0, opacity: 1 }}
    initial={{ x: -20, opacity: 0 }}
    viewport={{ once: true }}
    className={`p-6 md:p-10 rounded-2xl md:rounded-[2.5rem] border transition-all duration-500 hover:scale-[1.01] ${highlight ? "bg-[#022C22] text-white border-[#D4AF37]/40 shadow-2xl" : "bg-[#FDFCF7] text-[#022C22] border-[#022C22]/5 shadow-sm"}`}
  >
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
      <div className="flex items-center gap-4 md:gap-8">
        <div
          className={`w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center shrink-0 ${highlight ? "bg-[#D4AF37] text-[#022C22]" : "bg-[#022C22] text-[#D4AF37]"}`}
        >
          <Clock size={20} className="md:w-6 md:h-6" />
        </div>
        <div>
          <h4
            className={`text-xl md:text-2xl font-semibold mb-0.5 md:mb-1 font-gujarati ${highlight ? "text-[#D4AF37]" : ""}`}
          >
            {title}
          </h4>
          <p
            className={`text-[10px] md:text-xs font-english tracking-[0.2em] uppercase ${highlight ? "text-white/50" : "text-gray-400 font-medium"}`}
          >
            {date} • {time}
          </p>
        </div>
      </div>
      <div
        className={`flex items-center gap-2 md:gap-3 text-[10px] md:text-xs font-english font-medium tracking-widest uppercase px-4 md:px-6 py-2 rounded-full self-start md:self-auto ${highlight ? "bg-white/5 text-[#D4AF37]" : "bg-white text-[#022C22] shadow-sm"}`}
      >
        <MapPin size={12} className="md:w-4 md:h-4 opacity-60" />
        <span>{location}</span>
      </div>
    </div>
  </motion.div>
);

const FamilyCol = ({ title, members }) => (
  <div className="flex flex-col group">
    <h4 className="text-white font-gujarati font-light text-xl md:text-2xl mb-6 md:mb-10 flex items-center gap-3 md:gap-4 border-b border-[#D4AF37]/10 pb-3 md:pb-4 transition-colors group-hover:border-[#D4AF37]/40">
      <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full opacity-40"></div>
      {title}
    </h4>
    <div className="space-y-4 md:space-y-6">
      {members.map((m, i) => (
        <p
          key={i}
          className="text-xl md:text-2xl text-white/40 hover:text-white transition-colors cursor-default font-gujarati font-light tracking-wide"
        >
          {m}
        </p>
      ))}
    </div>
  </div>
);

const VenueBox = ({ host, title, address, phone, mapLink }) => (
  <div className="p-8 md:p-14 border border-[#022C22]/5 rounded-[2rem] md:rounded-[3.5rem] bg-white hover:shadow-2xl transition-all duration-700 group relative flex flex-col h-full">
    <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-[#022C22]/5 rounded-bl-full pointer-events-none transition-all duration-700 group-hover:bg-[#D4AF37]/5"></div>
    <div className="relative z-10 flex-grow">
      <p className="text-[9px] md:text-[10px] font-english font-medium text-[#D4AF37] uppercase tracking-[0.4em] mb-4 opacity-60">
        {host}
      </p>
      <h3 className="text-2xl md:text-4xl font-semibold text-[#022C22] mb-4 md:mb-8 group-hover:text-[#D4AF37] transition-colors font-gujarati tracking-tight">
        {title}
      </h3>
      <p className="text-sm md:text-lg text-gray-400 mb-8 md:mb-14 flex gap-3 md:gap-4 leading-relaxed font-gujarati font-light">
        <MapPin size={18} className="shrink-0 text-[#D4AF37] opacity-40" />
        {address}
      </p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mt-auto">
      <a
        href={`tel:${phone.replace(/\s/g, "")}`}
        className="flex items-center justify-center gap-2 md:gap-3 px-6 md:px-8 py-3 md:py-4 bg-[#022C22] text-[#D4AF37] rounded-xl md:rounded-[1.5rem] hover:brightness-110 transition-all font-english font-medium shadow-xl border border-[#D4AF37]/20 text-xs md:text-sm tracking-widest uppercase"
      >
        <Phone size={14} />
        {phone}
      </a>
      <a
        href={mapLink}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-2 md:gap-3 px-6 md:px-8 py-3 md:py-4 border border-[#022C22]/10 text-[#022C22] rounded-xl md:rounded-[1.5rem] hover:bg-[#022C22] hover:text-white transition-all font-english font-medium text-xs md:text-sm tracking-widest uppercase"
      >
        <Navigation size={14} />
        GPS Route
      </a>
    </div>
  </div>
);

export default App;
