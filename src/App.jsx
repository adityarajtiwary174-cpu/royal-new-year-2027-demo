import React, { useEffect, useState, useCallback, useRef } from 'react';
import { CONFIG } from './config.js';
import { soundEngine } from './utils/sound.js';
import RoyalScene3D from './components/RoyalScene3D.jsx';

// ======================================================
// HINDI + EMOJI SAFE GRAPHEME SPLITTER (NO BROKEN MATRAS/EMOJIS)
// ======================================================
function splitGraphemes(str) {
  if (!str) return [];
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    const segmenter = new Intl.Segmenter('hi', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(str), (seg) => seg.segment);
  }
  return Array.from(str);
}

// ======================================================
// REUSABLE HOOK & COMPONENT: SMOOTH SLIGHTLY-SLOWER TYPEWRITER
// ======================================================
function useTypewriter(fullText, speedMs = 42, active = true, delayMs = 0) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!active) {
      setDisplayed('');
      setDone(false);
      return;
    }

    const units = splitGraphemes(fullText);
    setDisplayed('');
    setDone(false);

    if (units.length === 0) {
      setDone(true);
      return;
    }

    let idx = 0;
    let intervalId = null;

    const startTimer = setTimeout(() => {
      intervalId = setInterval(() => {
        idx += 1;
        setDisplayed(units.slice(0, idx).join(''));
        if (idx >= units.length) {
          clearInterval(intervalId);
          setDone(true);
        }
      }, speedMs);
    }, delayMs);

    return () => {
      clearTimeout(startTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [fullText, speedMs, active, delayMs]);

  return { displayed, done };
}

function TypewriterText({
  text,
  speed = 42,
  delay = 0,
  active = true,
  showCursor = true,
  onDone,
}) {
  const { displayed, done } = useTypewriter(text, speed, active, delay);
  const doneCalledRef = useRef(false);

  useEffect(() => {
    doneCalledRef.current = false;
  }, [text, active]);

  useEffect(() => {
    if (done && !doneCalledRef.current) {
      doneCalledRef.current = true;
      onDone?.();
    }
  }, [done, onDone]);

  return (
    <>
      {displayed}
      {showCursor && active && !done && <span className="type-cursor" />}
    </>
  );
}

// ======================================================
// REUSABLE ROYAL CORNER ORNAMENT SVG
// ======================================================
function CornerAccent({ className }) {
  return (
    <svg
      className={`corner-ornament ${className}`}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 36V12C4 7.58 7.58 4 12 4H36"
        stroke="#C98E00"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M10 30V15C10 12.24 12.24 10 15 10H30"
        stroke="#FFD84D"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle
        cx="10"
        cy="10"
        r="3.2"
        fill="#FFD700"
        stroke="#8F5D00"
        strokeWidth="1"
      />
      <path d="M18 4L20 1L22 4" fill="#FFD700" />
      <path d="M4 18L1 20L4 22" fill="#FFD700" />
    </svg>
  );
}

// ======================================================
// SAFE ROYAL GOLDEN SVG FALLBACK FOR MISSING PHOTOS
// ======================================================
function RoyalPhotoFallback({ index, title }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background:
          'radial-gradient(circle at 50% 40%, #fffef8 0%, #f9e6a8 65%, #e8c252 100%)',
        padding: '18px',
        textAlign: 'center',
      }}
    >
      <svg
        width="74"
        height="74"
        viewBox="0 0 80 80"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="40"
          cy="40"
          r="35"
          stroke="#B57E00"
          strokeWidth="2.5"
          strokeDasharray="4 4"
        />
        <path
          d="M22 48L28 28L40 38L52 28L58 48H22Z"
          fill="#FFD700"
          stroke="#8F5F00"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="28" cy="24" r="3.2" fill="#A61328" />
        <circle cx="40" cy="20" r="3.8" fill="#A61328" />
        <circle cx="52" cy="24" r="3.2" fill="#A61328" />
        <rect x="22" y="50" width="36" height="6" rx="3" fill="#B57E00" />
      </svg>
      <div
        className="text-royal-gold-display"
        style={{
          fontSize: '1.05rem',
          marginTop: '10px',
          letterSpacing: '0.5px',
        }}
      >
        Golden Memory #{index + 1}
      </div>
      <div
        className="text-royal-black"
        style={{ fontSize: '0.84rem', marginTop: '4px' }}
      >
        {title}
      </div>
      <div
        className="text-royal-gold"
        style={{ fontSize: '0.72rem', marginTop: '8px', opacity: 0.9 }}
      >
        Upload public/photos/{index + 1}.jpg to display photo ✨
      </div>
    </div>
  );
}

// ======================================================
// STAGE 9: ORNATE 3D METALLIC "HAPPY NEW YEAR 2027" HERO
// ======================================================
function Hero2027Centerpiece() {
  return (
    <div className="hero-2027-stage">
      <svg
        className="hero-2027-sculpture"
        viewBox="0 0 420 310"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Happy New Year 2027"
      >
        <defs>
          <linearGradient id="goldGloss" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF8C7" />
            <stop offset="32%" stopColor="#FFD700" />
            <stop offset="68%" stopColor="#E6A400" />
            <stop offset="100%" stopColor="#8F5D00" />
          </linearGradient>
          <linearGradient id="goldGlitter" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE97F" />
            <stop offset="28%" stopColor="#D69908" />
            <stop offset="55%" stopColor="#FFF2A8" />
            <stop offset="82%" stopColor="#B87E00" />
            <stop offset="100%" stopColor="#FFD700" />
          </linearGradient>
          <linearGradient id="silverSparkle" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="40%" stopColor="#E6E8EC" />
            <stop offset="72%" stopColor="#C8CCD4" />
            <stop offset="100%" stopColor="#F4F6F8" />
          </linearGradient>
          <filter id="goldShadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow
              dx="0"
              dy="6"
              stdDeviation="3.5"
              floodColor="#7D5000"
              floodOpacity="0.48"
            />
          </filter>
        </defs>

        <g opacity="0.94">
          <path
            d="M52 178L56 156L60 178L82 182L60 186L56 208L52 186L30 182Z"
            fill="url(#silverSparkle)"
            stroke="#C99610"
            strokeWidth="1"
          />
          <path
            d="M366 142L369 124L372 142L390 145L372 148L369 166L366 148L348 145Z"
            fill="url(#goldGloss)"
          />
          <path
            d="M210 278L214 258L218 278L238 282L218 286L214 304L210 286L190 282Z"
            fill="url(#goldGloss)"
          />
          <path
            d="M58 256L62 240L66 256L82 260L66 264L62 280L58 264L42 260Z"
            fill="url(#goldGloss)"
          />
        </g>

        <text
          x="210"
          y="96"
          textAnchor="middle"
          fontFamily="'Great Vibes', cursive"
          fontSize="106"
          fill="url(#goldGloss)"
          stroke="#8A5900"
          strokeWidth="2.4"
          filter="url(#goldShadow)"
        >
          Happy
        </text>

        <text
          x="210"
          y="150"
          textAnchor="middle"
          fontFamily="'Cinzel', serif"
          fontWeight="800"
          fontSize="44"
          letterSpacing="3"
          fill="url(#goldGlitter)"
          stroke="#7A4F00"
          strokeWidth="2"
          filter="url(#goldShadow)"
        >
          NEW YEAR
        </text>

        <text
          x="210"
          y="258"
          textAnchor="middle"
          fontFamily="'Playfair Display', serif"
          fontWeight="700"
          fontSize="124"
          letterSpacing="4"
          fill="url(#silverSparkle)"
          stroke="#C58B00"
          strokeWidth="4.5"
          filter="url(#goldShadow)"
        >
          2027
        </text>

        <g transform="translate(174, 214)">
          <circle
            cx="0"
            cy="0"
            r="16"
            fill="none"
            stroke="#D9A30B"
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
          <path
            d="M0 -24L4 -5L22 -10L7 0L22 10L4 5L0 24L-4 5L-22 10L-7 0L-22 -10L-4 -5Z"
            fill="url(#goldGloss)"
            stroke="#8F5E00"
            strokeWidth="0.8"
          />
        </g>

        <circle cx="96" cy="196" r="4" fill="#FFD700" />
        <circle cx="112" cy="242" r="3.5" fill="#FFD700" />
        <circle cx="246" cy="196" r="4" fill="#FFD700" />
        <circle cx="268" cy="242" r="3.5" fill="#FFD700" />
        <circle cx="326" cy="194" r="4" fill="#FFD700" />
        <circle cx="308" cy="244" r="3.5" fill="#FFD700" />
      </svg>
    </div>
  );
}

// ======================================================
// MAIN 12-STAGE ROYAL APPLICATION
// ======================================================
export default function App() {
  const [stage, setStage] = useState(1);
  const [muted, setMuted] = useState(false);
  const [flashActive, setFlashActive] = useState(false);

  const [welcomeLine1Done, setWelcomeLine1Done] = useState(false);
  const [envelopeP1Done, setEnvelopeP1Done] = useState(false);
  const [envelopeP2Done, setEnvelopeP2Done] = useState(false);
  const [cardLine1Done, setCardLine1Done] = useState(false);

  const [quizIndex, setQuizIndex] = useState(0);
  const [wrongOptionIdx, setWrongOptionIdx] = useState(null);
  const [correctOptionIdx, setCorrectOptionIdx] = useState(null);
  const [quizFeedback, setQuizFeedback] = useState('');
  const [quizFeedbackType, setQuizFeedbackType] = useState('');

  const [door2026Open, setDoor2026Open] = useState(false);
  const [stage7Sub, setStage7Sub] = useState('running');
  const [door2027Open, setDoor2027Open] = useState(false);

  const [diaryPhase, setDiaryPhase] = useState('closed');
  const [memoryIndex, setMemoryIndex] = useState(0);
  const [flippingFromIndex, setFlippingFromIndex] = useState(null);
  const [failedPhotos, setFailedPhotos] = useState({});

  const [envelopeTimer, setEnvelopeTimer] = useState(
    CONFIG.envelope.autoCloseSeconds
  );
  const [envelopeFolding, setEnvelopeFolding] = useState(false);

  const [cakeCut, setCakeCut] = useState(false);

  const [cardPhase, setCardPhase] = useState('closed');
  const [shayariIndex, setShayariIndex] = useState(0);

  const stageTimersRef = useRef([]);

  const clearScheduledTimers = useCallback(() => {
    stageTimersRef.current.forEach((id) => clearTimeout(id));
    stageTimersRef.current = [];
  }, []);

  const scheduleTimer = useCallback((fn, ms) => {
    const id = setTimeout(fn, ms);
    stageTimersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    return () => {
      clearScheduledTimers();
      soundEngine.stopMusic();
    };
  }, [clearScheduledTimers]);

  useEffect(() => {
    if (stage === 1) setWelcomeLine1Done(false);
    if (stage === 8) {
      setEnvelopeP1Done(false);
      setEnvelopeP2Done(false);
    }
    if (stage === 11) setCardLine1Done(false);
  }, [stage]);

  const transitionWithFlash = useCallback(
    (nextStageFn, holdMs = 360) => {
      setFlashActive(true);
      scheduleTimer(() => {
        nextStageFn();
      }, holdMs);
      scheduleTimer(() => {
        setFlashActive(false);
      }, holdMs + 420);
    },
    [scheduleTimer]
  );

  const handleToggleMute = () => {
    const nowMuted = soundEngine.toggleMute();
    setMuted(nowMuted);
  };

  // Gently slowed typewriter speeds across Quiz, Diary & Shayari
  const currentQuestionObj =
    CONFIG.quiz.questions[quizIndex] || CONFIG.quiz.questions[0];
  const quizTypewriter = useTypewriter(
    currentQuestionObj.question,
    46,
    stage === 2
  );

  const currentMemory =
    CONFIG.diary.memories[memoryIndex] || CONFIG.diary.memories[0];
  const memoryTypewriter = useTypewriter(
    currentMemory.caption,
    38,
    stage === 6 && diaryPhase === 'fullscreen' && flippingFromIndex === null
  );

  const currentShayari = CONFIG.greetingCard.shayaris[shayariIndex] || '';
  const shayariTypewriter = useTypewriter(currentShayari, 42, stage === 12);

  const handleSceneComplete = useCallback(
    (event) => {
      if (event === 'lockDone') {
        transitionWithFlash(() => setStage(4), 340);
      } else if (event === 'castle2026Done') {
        transitionWithFlash(() => {
          setDoor2026Open(false);
          setStage(5);
        }, 320);
      } else if (event === 'door2026Done') {
        transitionWithFlash(() => {
          setDiaryPhase('closed');
          setMemoryIndex(0);
          setFlippingFromIndex(null);
          setStage(6);
        }, 340);
      } else if (event === 'castle2027Done') {
        setStage7Sub('door');
      } else if (event === 'door2027Done') {
        transitionWithFlash(() => {
          setEnvelopeTimer(CONFIG.envelope.autoCloseSeconds);
          setEnvelopeFolding(false);
          setStage(8);
        }, 360);
      }
    },
    [transitionWithFlash]
  );

  useEffect(() => {
    if (stage === 3) {
      const id = setTimeout(() => {
        soundEngine.playLockOpen();
      }, 1550);
      return () => clearTimeout(id);
    }
  }, [stage]);

  const advanceFromEnvelope = useCallback(() => {
    if (envelopeFolding) return;
    soundEngine.playClick();
    setEnvelopeFolding(true);
    scheduleTimer(() => {
      setStage(9);
    }, 760);
  }, [envelopeFolding, scheduleTimer]);

  useEffect(() => {
    if (stage !== 8 || envelopeFolding) return;

    if (envelopeTimer <= 0) {
      advanceFromEnvelope();
      return;
    }

    const tick = setTimeout(() => {
      setEnvelopeTimer((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(tick);
  }, [stage, envelopeTimer, envelopeFolding, advanceFromEnvelope]);

  const handleQuizOption = (idx) => {
    if (correctOptionIdx !== null) return;

    if (idx === currentQuestionObj.correctIndex) {
      soundEngine.playCorrect();
      setWrongOptionIdx(null);
      setCorrectOptionIdx(idx);
      setQuizFeedback(CONFIG.quiz.correctFeedback);
      setQuizFeedbackType('correct');

      scheduleTimer(() => {
        setCorrectOptionIdx(null);
        setWrongOptionIdx(null);
        setQuizFeedback('');
        setQuizFeedbackType('');

        if (quizIndex + 1 < CONFIG.quiz.questions.length) {
          setQuizIndex((prev) => prev + 1);
        } else {
          setStage(3);
        }
      }, 1300);
    } else {
      soundEngine.playWrong();
      setWrongOptionIdx(idx);
      setQuizFeedback(CONFIG.quiz.wrongFeedback);
      setQuizFeedbackType('wrong');
      scheduleTimer(() => {
        setWrongOptionIdx(null);
      }, 520);
    }
  };

  const handleOpenDoor2026 = () => {
    if (door2026Open) return;
    soundEngine.playDoorOpen();
    setDoor2026Open(true);
  };

  const handleOpenDoor2027 = () => {
    if (door2027Open) return;
    soundEngine.playDoorOpen();
    soundEngine.playNewYearRingtone(CONFIG.customMusicUrl);
    setDoor2027Open(true);
  };

  const handleTapClosedDiary = () => {
    soundEngine.playPageFlip();
    setDiaryPhase('openSpread');
  };

  const handleTapRightPage = () => {
    soundEngine.playPageFlip();
    setMemoryIndex(0);
    setDiaryPhase('fullscreen');
  };

  const handleNextMemory = () => {
    if (flippingFromIndex !== null) return;

    const total = CONFIG.diary.memories.length;
    if (memoryIndex + 1 < total) {
      soundEngine.playPageFlip();
      setFlippingFromIndex(memoryIndex);
      setMemoryIndex((prev) => prev + 1);

      scheduleTimer(() => {
        setFlippingFromIndex(null);
      }, 880);
    } else {
      soundEngine.playPageFlip();
      setDiaryPhase('closing');
      scheduleTimer(() => {
        transitionWithFlash(() => {
          setStage7Sub('running');
          setDoor2027Open(false);
          setStage(7);
        }, 320);
      }, 1150);
    }
  };

  const handleCutCake = () => {
    if (cakeCut) return;
    soundEngine.playClick();
    soundEngine.playNewYearRingtone(CONFIG.customMusicUrl);
    setCakeCut(true);

    scheduleTimer(() => {
      transitionWithFlash(() => {
        setCardPhase('closed');
        setStage(11);
      }, 340);
    }, 3000);
  };

  const handleOpenGreetingCard = () => {
    if (cardPhase !== 'closed') return;
    soundEngine.playPageFlip();
    setCardPhase('opening');
    scheduleTimer(() => {
      setCardLine1Done(false);
      setCardPhase('expanded');
    }, 1300);
  };

  const handleNextShayari = () => {
    soundEngine.playPageFlip();
    if (shayariIndex + 1 < CONFIG.greetingCard.shayaris.length) {
      setShayariIndex((prev) => prev + 1);
    }
  };

  const handleReplayAll = () => {
    clearScheduledTimers();
    soundEngine.stopMusic();
    soundEngine.playClick();
    setQuizIndex(0);
    setWrongOptionIdx(null);
    setCorrectOptionIdx(null);
    setQuizFeedback('');
    setDoor2026Open(false);
    setDiaryPhase('closed');
    setMemoryIndex(0);
    setFlippingFromIndex(null);
    setStage7Sub('running');
    setDoor2027Open(false);
    setEnvelopeTimer(CONFIG.envelope.autoCloseSeconds);
    setEnvelopeFolding(false);
    setCakeCut(false);
    setCardPhase('closed');
    setShayariIndex(0);
    setWelcomeLine1Done(false);
    transitionWithFlash(() => setStage(1), 280);
  };

  const getSceneMode = () => {
    if (stage === 1 || stage === 2) return 'stars';
    if (stage === 3) return 'lock';
    if (stage === 4) return 'castle2026';
    if (stage === 5) return 'door2026';
    if (stage === 6) return 'diary';
    if (stage === 7) return stage7Sub === 'running' ? 'castle2027' : 'door2027';
    if (stage === 8) return 'envelopeCat';
    if (stage === 9) return 'heroConfetti';
    if (stage === 10) return 'cake';
    return 'card';
  };

  const markPhotoFailed = (idx) => {
    setFailedPhotos((prev) => ({ ...prev, [idx]: true }));
  };

  const renderMemoryImage = (memIdx) => {
    const item = CONFIG.diary.memories[memIdx];
    if (!item) return null;
    if (failedPhotos[memIdx]) {
      return <RoyalPhotoFallback index={memIdx} title={item.title} />;
    }
    return (
      <img
        src={item.photo}
        alt={item.title}
        className="diary-photo-img"
        onError={() => markPhotoFailed(memIdx)}
      />
    );
  };

  return (
    <div className="royal-viewport">
      <RoyalScene3D
        mode={getSceneMode()}
        doorOpen={stage === 5 ? door2026Open : door2027Open}
        cakeCut={cakeCut}
        onAnimationComplete={handleSceneComplete}
      />

      <div className="royal-frame-outer" />
      <div className="royal-frame-inner" />
      <CornerAccent className="corner-tl" />
      <CornerAccent className="corner-tr" />
      <CornerAccent className="corner-bl" />
      <CornerAccent className="corner-br" />

      <button
        type="button"
        className="sound-toggle-btn"
        onClick={handleToggleMute}
        aria-label={muted ? 'Unmute Sound' : 'Mute Sound'}
      >
        {muted ? '🔇' : '🔊'}
      </button>

      <div className={`golden-flash ${flashActive ? 'active' : ''}`} />

      {/* ====================================================
          STAGE 1: ROYAL WELCOME PAGE
         ==================================================== */}
      {stage === 1 && (
        <main className="stage-overlay">
          <div className="royal-card">
            <div style={{ fontSize: '2.2rem', marginBottom: '10px' }}>👑✨</div>
            <h1
              className="text-royal-gold-display"
              style={{
                fontSize: '1.35rem',
                lineHeight: 1.45,
                marginBottom: '14px',
                minHeight: '62px',
              }}
            >
              <TypewriterText
                text={CONFIG.welcome.goldLine}
                speed={46}
                onDone={() => setWelcomeLine1Done(true)}
              />
            </h1>
            <p
              className="text-royal-black"
              style={{
                fontSize: '1rem',
                lineHeight: 1.65,
                marginBottom: '26px',
                minHeight: '78px',
              }}
            >
              <TypewriterText
                text={CONFIG.welcome.blackLine}
                speed={36}
                active={welcomeLine1Done}
              />
            </p>
            <button
              type="button"
              className="btn-gold-3d full-width"
              onClick={() => {
                soundEngine.playClick();
                setStage(2);
              }}
            >
              {CONFIG.welcome.buttonText}
            </button>
          </div>
        </main>
      )}

      {/* ====================================================
          STAGE 2: 3-QUESTION INTERACTIVE ROYAL QUIZ
         ==================================================== */}
      {stage === 2 && (
        <main className="stage-overlay space-between">
          <div
            style={{
              marginTop: '24px',
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div className="royal-ribbon">
              <TypewriterText
                text={CONFIG.quiz.ribbonHeading}
                speed={34}
                showCursor={false}
              />
            </div>
          </div>

          <div className="royal-card" style={{ margin: 'auto 0' }}>
            <div
              className="text-royal-black"
              style={{
                fontSize: '0.8rem',
                letterSpacing: '1px',
                marginBottom: '8px',
              }}
            >
              QUESTION {quizIndex + 1} OF {CONFIG.quiz.questions.length}
            </div>

            <h2
              className="text-royal-gold"
              style={{ fontSize: '1.2rem', lineHeight: 1.5, minHeight: '60px' }}
            >
              {quizTypewriter.displayed}
              {!quizTypewriter.done && <span className="type-cursor" />}
            </h2>

            {CONFIG.isDemo && (
              <div className="demo-hint-box text-royal-black">
                [
                <TypewriterText
                  key={`hint-${quizIndex}`}
                  text={currentQuestionObj.demoHint}
                  speed={24}
                  showCursor={false}
                />
                ]
              </div>
            )}

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '11px',
                marginTop: '18px',
                minHeight: '225px',
              }}
            >
              {quizTypewriter.done &&
                currentQuestionObj.options.map((opt, idx) => {
                  const isWrong = wrongOptionIdx === idx;
                  const isCorrect = correctOptionIdx === idx;
                  return (
                    <button
                      key={`${quizIndex}-${opt}`}
                      type="button"
                      className={`quiz-option-btn ${
                        isWrong ? 'option-wrong' : ''
                      } ${isCorrect ? 'option-correct' : ''}`}
                      style={{ animationDelay: `${idx * 95}ms` }}
                      onClick={() => handleQuizOption(idx)}
                    >
                      {opt}
                    </button>
                  );
                })}
            </div>

            {quizFeedback && (
              <p
                className={
                  quizFeedbackType === 'correct'
                    ? 'text-royal-gold'
                    : 'text-royal-black'
                }
                style={{
                  marginTop: '14px',
                  fontSize: '0.92rem',
                  lineHeight: 1.45,
                  minHeight: '42px',
                }}
              >
                <TypewriterText
                  key={`fb-${quizFeedback}-${wrongOptionIdx}-${correctOptionIdx}`}
                  text={quizFeedback}
                  speed={30}
                />
              </p>
            )}
          </div>

          <div style={{ height: '10px' }} />
        </main>
      )}

      {/* ====================================================
          STAGE 3: 3D AUTO LOCK & KEY ANIMATION
         ==================================================== */}
      {stage === 3 && (
        <main className="stage-overlay space-between">
          <div style={{ marginTop: '34px' }}>
            <div className="royal-ribbon">
              <TypewriterText
                text="Unlocking Your Royal Surprise ✨"
                speed={38}
                showCursor={false}
              />
            </div>
          </div>
          <div />
          <div className="royal-card" style={{ padding: '14px 18px' }}>
            <p className="text-royal-gold" style={{ fontSize: '0.98rem' }}>
              <TypewriterText
                text="ताला खुल रहा है... जादुई दुनिया में स्वागत है 🔑✨"
                speed={44}
              />
            </p>
          </div>
        </main>
      )}

      {/* ====================================================
          STAGE 4: 2026 3D ROYAL CASTLE + CUTE CROWNED CAT
         ==================================================== */}
      {stage === 4 && (
        <main className="stage-overlay space-between">
          <div style={{ marginTop: '28px' }}>
            <div className="royal-ribbon">
              <TypewriterText
                text="Castle of 2026 Memories 🏰✨"
                speed={38}
                showCursor={false}
              />
            </div>
          </div>
          <div />
          <div className="royal-card" style={{ padding: '16px 18px' }}>
            <p
              className="text-royal-gold"
              style={{ fontSize: '1rem', lineHeight: 1.5 }}
            >
              <TypewriterText text={CONFIG.castle2026.catCaption} speed={44} />
            </p>
          </div>
        </main>
      )}

      {/* ====================================================
          STAGE 5: 2026 GOLDEN STONE-ARCH DOUBLE DOOR
         ==================================================== */}
      {stage === 5 && (
        <main className="stage-overlay space-between">
          <div style={{ marginTop: '30px' }}>
            <h2
              className="text-royal-gold-display"
              style={{ fontSize: '1.15rem' }}
            >
              <TypewriterText text="2026 Royal Gate ✨" speed={44} />
            </h2>
          </div>

          <div
            className="door-tap-zone"
            onClick={handleOpenDoor2026}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleOpenDoor2026()}
          >
            {!door2026Open && (
              <div className="royal-ribbon" style={{ fontSize: '0.96rem' }}>
                <TypewriterText
                  text={CONFIG.door2026.nameplate}
                  speed={38}
                  showCursor={false}
                />
              </div>
            )}
          </div>

          <div style={{ width: '100%' }}>
            <button
              type="button"
              className="btn-gold-3d full-width"
              onClick={handleOpenDoor2026}
              disabled={door2026Open}
            >
              <TypewriterText
                text={CONFIG.door2026.instruction}
                speed={32}
                showCursor={false}
              />
            </button>
          </div>
        </main>
      )}

      {/* ====================================================
          STAGE 6: 3D VINTAGE BROWN DIARY & 6 GOLDEN MEMORIES
         ==================================================== */}
      {stage === 6 && (
        <main className="stage-overlay">
          {diaryPhase !== 'fullscreen' ? (
            <div className="diary-3d-stage">
              <div
                className={`diary-book-container ${
                  diaryPhase === 'closed'
                    ? 'floating'
                    : diaryPhase === 'openSpread'
                    ? 'is-open'
                    : 'is-closing'
                }`}
                onClick={
                  diaryPhase === 'closed' ? handleTapClosedDiary : undefined
                }
              >
                <div
                  className="diary-right-base"
                  onClick={
                    diaryPhase === 'openSpread' ? handleTapRightPage : undefined
                  }
                >
                  <div style={{ fontSize: '1.6rem', marginBottom: '10px' }}>
                    ✨📖✨
                  </div>
                  <p
                    className="text-royal-gold font-serif-royal"
                    style={{ fontSize: '0.96rem', lineHeight: 1.55 }}
                  >
                    <TypewriterText
                      text={CONFIG.diary.rightPagePrompt}
                      speed={38}
                      active={diaryPhase === 'openSpread'}
                    />
                  </p>
                  {diaryPhase === 'openSpread' && (
                    <button
                      type="button"
                      className="btn-gold-3d"
                      style={{
                        marginTop: '16px',
                        padding: '8px 14px',
                        fontSize: '0.82rem',
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleTapRightPage();
                      }}
                    >
                      Tap Here ✨
                    </button>
                  )}
                </div>

                <div className="diary-front-cover">
                  <div className="diary-cover-face diary-cover-front">
                    <div className="diary-spine-shadow" />
                    <div className="diary-bookmark-ribbon" />
                    <div style={{ fontSize: '2rem', marginBottom: '10px' }}>
                      📖✨
                    </div>
                    <h2
                      className="font-serif-royal"
                      style={{
                        color: '#FFE37A',
                        fontSize: '1.55rem',
                        fontWeight: 700,
                        textShadow: '0 2px 6px rgba(0,0,0,0.65)',
                        marginBottom: '14px',
                      }}
                    >
                      <TypewriterText
                        text={CONFIG.diary.coverTitle}
                        speed={48}
                        showCursor={false}
                      />
                    </h2>
                    <div
                      className="royal-ribbon"
                      style={{ fontSize: '0.8rem', padding: '7px 12px' }}
                    >
                      <TypewriterText
                        key={`diary-sub-${diaryPhase}`}
                        text={
                          diaryPhase === 'closing'
                            ? 'Closing 2026 Memories ✨'
                            : CONFIG.diary.coverSubtitle
                        }
                        speed={34}
                        showCursor={false}
                      />
                    </div>
                  </div>

                  <div className="diary-cover-face diary-cover-back">
                    <div
                      className="text-royal-gold-display"
                      style={{ fontSize: '2.1rem', marginBottom: '10px' }}
                    >
                      {CONFIG.diary.leftPageYear}
                    </div>
                    <p
                      className="text-royal-black font-serif-royal"
                      style={{ fontSize: '0.84rem', lineHeight: 1.55 }}
                    >
                      <TypewriterText
                        text={CONFIG.diary.leftPageQuote}
                        speed={34}
                        active={diaryPhase === 'openSpread'}
                      />
                    </p>
                  </div>
                </div>
              </div>

              {diaryPhase === 'closed' && (
                <button
                  type="button"
                  className="btn-gold-3d"
                  style={{ marginTop: '34px' }}
                  onClick={handleTapClosedDiary}
                >
                  Open Our 2026 Diary 📖✨
                </button>
              )}
            </div>
          ) : (
            <div className="diary-fullscreen-wrapper">
              <div className="diary-page-sheet">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '8px',
                  }}
                >
                  <span
                    className="text-royal-gold-display"
                    style={{ fontSize: '0.92rem' }}
                  >
                    <TypewriterText
                      key={`mem-title-${memoryIndex}`}
                      text={currentMemory.title}
                      speed={42}
                      showCursor={false}
                    />
                  </span>
                  <span
                    className="text-royal-black"
                    style={{ fontSize: '0.8rem' }}
                  >
                    {memoryIndex + 1} / {CONFIG.diary.memories.length}
                  </span>
                </div>

                <div className="diary-photo-frame">
                  <div
                    key={`unroll-${memoryIndex}`}
                    className="diary-photo-unroll"
                  >
                    {renderMemoryImage(memoryIndex)}
                  </div>
                </div>

                <div className="diary-caption-area">
                  <p
                    className="text-royal-black font-serif-royal"
                    style={{
                      fontSize: '1.02rem',
                      lineHeight: 1.58,
                      fontWeight: 700,
                    }}
                  >
                    {memoryTypewriter.displayed}
                    {!memoryTypewriter.done && <span className="type-cursor" />}
                  </p>
                </div>

                <button
                  type="button"
                  className="btn-gold-3d full-width"
                  onClick={handleNextMemory}
                  disabled={flippingFromIndex !== null}
                >
                  {memoryIndex + 1 < CONFIG.diary.memories.length
                    ? CONFIG.diary.nextButtonText
                    : CONFIG.diary.finalButtonText}
                </button>
              </div>

              {flippingFromIndex !== null && (
                <div className="diary-turning-leaf">
                  <div className="diary-leaf-front">
                    <div className="diary-page-sheet">
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: '8px',
                        }}
                      >
                        <span
                          className="text-royal-gold-display"
                          style={{ fontSize: '0.92rem' }}
                        >
                          {CONFIG.diary.memories[flippingFromIndex]?.title}
                        </span>
                        <span
                          className="text-royal-black"
                          style={{ fontSize: '0.8rem' }}
                        >
                          {flippingFromIndex + 1} /{' '}
                          {CONFIG.diary.memories.length}
                        </span>
                      </div>
                      <div className="diary-photo-frame">
                        {renderMemoryImage(flippingFromIndex)}
                      </div>
                      <div className="diary-caption-area">
                        <p
                          className="text-royal-black font-serif-royal"
                          style={{
                            fontSize: '1.02rem',
                            lineHeight: 1.58,
                            fontWeight: 700,
                          }}
                        >
                          {CONFIG.diary.memories[flippingFromIndex]?.caption}
                        </p>
                      </div>
                      <div style={{ height: '50px' }} />
                    </div>
                  </div>
                  <div className="diary-leaf-back" />
                </div>
              )}
            </div>
          )}
        </main>
      )}

      {/* ====================================================
          STAGE 7: CAT RUNNING TO CASTLE OF 2027 + 2027 DOOR
         ==================================================== */}
      {stage === 7 && (
        <main className="stage-overlay space-between">
          <div style={{ marginTop: '28px', textAlign: 'center' }}>
            <h2
              className="text-royal-gold-display"
              style={{ fontSize: '1.25rem', lineHeight: 1.35 }}
            >
              <TypewriterText text={CONFIG.castle2027.topHeading} speed={42} />
            </h2>
          </div>

          {stage7Sub === 'door' ? (
            <>
              <div
                className="door-tap-zone"
                onClick={handleOpenDoor2027}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleOpenDoor2027()}
              >
                {!door2027Open && (
                  <div className="royal-ribbon" style={{ fontSize: '1.05rem' }}>
                    <TypewriterText
                      text={CONFIG.castle2027.doorNameplate}
                      speed={42}
                      showCursor={false}
                    />
                  </div>
                )}
              </div>

              <button
                type="button"
                className="btn-gold-3d full-width"
                onClick={handleOpenDoor2027}
                disabled={door2027Open}
              >
                <TypewriterText
                  text={CONFIG.castle2027.doorButton}
                  speed={34}
                  showCursor={false}
                />
              </button>
            </>
          ) : (
            <>
              <div />
              <div className="royal-card" style={{ padding: '14px 18px' }}>
                <p className="text-royal-gold" style={{ fontSize: '0.96rem' }}>
                  <TypewriterText
                    text="2027 के शाही महल की तरफ दौड़ते हुए... 🐾🏰✨"
                    speed={42}
                  />
                </p>
              </div>
            </>
          )}
        </main>
      )}

      {/* ====================================================
          STAGE 8: ROYAL RED-RIBBON ENVELOPE MESSAGE
         ==================================================== */}
      {stage === 8 && (
        <main
          className="stage-overlay"
          style={{ justifyContent: 'flex-start', paddingTop: '44px' }}
        >
          <div
            className={`envelope-wrapper ${
              envelopeFolding ? 'folding-up' : ''
            }`}
          >
            <div className="royal-letter-card">
              <div className="wax-seal-ribbon">
                <TypewriterText
                  text={CONFIG.envelope.ribbonTitle}
                  speed={36}
                  showCursor={false}
                />
              </div>

              <p
                className="text-royal-gold"
                style={{
                  fontSize: '0.98rem',
                  lineHeight: 1.55,
                  marginTop: '6px',
                  marginBottom: '10px',
                  minHeight: '46px',
                }}
              >
                <TypewriterText
                  text={CONFIG.envelope.paragraph1}
                  speed={32}
                  onDone={() => setEnvelopeP1Done(true)}
                />
              </p>

              <p
                className="text-royal-gold"
                style={{
                  fontSize: '0.9rem',
                  lineHeight: 1.58,
                  marginBottom: '12px',
                  minHeight: '112px',
                }}
              >
                <TypewriterText
                  text={CONFIG.envelope.paragraph2}
                  speed={26}
                  active={envelopeP1Done}
                  onDone={() => setEnvelopeP2Done(true)}
                />
              </p>

              <p
                className="text-royal-black"
                style={{
                  fontSize: '0.92rem',
                  fontWeight: 700,
                  marginBottom: '14px',
                  minHeight: '24px',
                }}
              >
                <TypewriterText
                  text={CONFIG.envelope.authorLine}
                  speed={34}
                  active={envelopeP2Done}
                />
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <span
                  className="text-royal-black"
                  style={{ fontSize: '0.78rem', opacity: 0.78 }}
                >
                  Auto-next in {envelopeTimer}s
                </span>
                <button
                  type="button"
                  className="btn-gold-3d"
                  style={{
                    minHeight: '42px',
                    padding: '8px 18px',
                    fontSize: '0.9rem',
                  }}
                  onClick={advanceFromEnvelope}
                >
                  {CONFIG.envelope.nextButtonText}
                </button>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ====================================================
          STAGE 9: ANIMATED 3D "HAPPY NEW YEAR 2027" HERO
         ==================================================== */}
      {stage === 9 && (
        <main className="stage-overlay space-between">
          <div style={{ marginTop: '26px' }}>
            <div className="royal-ribbon">
              <TypewriterText
                text="Royal Celebration 2027 ✨🎆"
                speed={38}
                showCursor={false}
              />
            </div>
          </div>

          <Hero2027Centerpiece />

          <button
            type="button"
            className="btn-gold-3d full-width"
            onClick={() => {
              soundEngine.playClick();
              setCakeCut(false);
              setStage(10);
            }}
          >
            <TypewriterText
              text={CONFIG.hero2027.buttonText}
              speed={32}
              showCursor={false}
            />
          </button>
        </main>
      )}

      {/* ====================================================
          STAGE 10: 3D WHITE & GOLD NEW YEAR CAKE CUTTING
         ==================================================== */}
      {stage === 10 && (
        <main className="stage-overlay space-between">
          <div style={{ marginTop: '28px', textAlign: 'center' }}>
            {cakeCut ? (
              <div className="royal-ribbon" style={{ fontSize: '1.08rem' }}>
                <TypewriterText
                  key="cake-celebrate-ribbon"
                  text={CONFIG.cake.celebrationText}
                  speed={38}
                  showCursor={false}
                />
              </div>
            ) : (
              <div className="royal-ribbon">
                <TypewriterText
                  key="cake-idle-ribbon"
                  text="Royal New Year 2027 Cake 🎂✨"
                  speed={38}
                  showCursor={false}
                />
              </div>
            )}
          </div>

          <div />

          <div style={{ width: '100%' }}>
            {!cakeCut ? (
              <button
                type="button"
                className="btn-gold-3d full-width"
                onClick={handleCutCake}
              >
                {CONFIG.cake.cutButtonText}
              </button>
            ) : (
              <div className="royal-card" style={{ padding: '14px 18px' }}>
                <p
                  className="text-royal-gold-display"
                  style={{ fontSize: '1.1rem' }}
                >
                  <TypewriterText
                    text={CONFIG.cake.celebrationText}
                    speed={44}
                  />
                </p>
              </div>
            )}
          </div>
        </main>
      )}

      {/* ====================================================
          STAGE 11: 3D GREETING CARD (SLOW-MO OPEN & EXPAND)
         ==================================================== */}
      {stage === 11 && (
        <main className="stage-overlay">
          {cardPhase !== 'expanded' ? (
            <div className="greeting-card-scene">
              <div
                className={`greeting-card-3d ${
                  cardPhase === 'closed' ? 'floating' : 'opening'
                }`}
                onClick={handleOpenGreetingCard}
              >
                <div className="greeting-inner-preview">
                  <p
                    className="text-royal-gold-display"
                    style={{ fontSize: '1.1rem' }}
                  >
                    For My Jaan ✨
                  </p>
                </div>

                <div className="greeting-card-cover">
                  <div className="greeting-cover-front">
                    <div style={{ fontSize: '2.2rem', marginBottom: '12px' }}>
                      💌👑
                    </div>
                    <h2
                      className="text-royal-gold-display"
                      style={{
                        fontSize: '1.6rem',
                        lineHeight: 1.35,
                        marginBottom: '20px',
                      }}
                    >
                      <TypewriterText
                        text={CONFIG.greetingCard.coverTitle}
                        speed={46}
                        showCursor={false}
                      />
                    </h2>
                    <div
                      className="royal-ribbon"
                      style={{ fontSize: '0.84rem' }}
                    >
                      <TypewriterText
                        text={CONFIG.greetingCard.coverPrompt}
                        speed={34}
                        showCursor={false}
                      />
                    </div>
                  </div>
                  <div className="greeting-cover-back" />
                </div>
              </div>
            </div>
          ) : (
            <div className="greeting-expanded-card">
              <div className="royal-ribbon">
                <TypewriterText
                  text="Royal Greeting Card 💌✨"
                  speed={38}
                  showCursor={false}
                />
              </div>

              <div style={{ padding: '12px 6px' }}>
                <div style={{ fontSize: '2.2rem', marginBottom: '14px' }}>
                  💛✨
                </div>
                <h2
                  className="text-royal-gold-display"
                  style={{
                    fontSize: '1.35rem',
                    lineHeight: 1.5,
                    marginBottom: '18px',
                    minHeight: '64px',
                  }}
                >
                  <TypewriterText
                    text={CONFIG.greetingCard.page1Line1}
                    speed={40}
                    onDone={() => setCardLine1Done(true)}
                  />
                </h2>
                <p
                  className="text-royal-gold"
                  style={{
                    fontSize: '1.05rem',
                    lineHeight: 1.65,
                    minHeight: '84px',
                  }}
                >
                  <TypewriterText
                    text={CONFIG.greetingCard.page1Line2}
                    speed={35}
                    active={cardLine1Done}
                  />
                </p>
              </div>

              <button
                type="button"
                className="btn-gold-3d full-width"
                onClick={() => {
                  soundEngine.playPageFlip();
                  setShayariIndex(0);
                  setStage(12);
                }}
              >
                {CONFIG.greetingCard.page1Button}
              </button>
            </div>
          )}
        </main>
      )}

      {/* ====================================================
          STAGE 12: 6 ROMANTIC NEW YEAR SHAYARIS (CARD PAGE 2)
         ==================================================== */}
      {stage === 12 && (
        <main className="stage-overlay">
          <div
            key={`shayari-card-${shayariIndex}`}
            className="greeting-expanded-card card-page-flip-in"
          >
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <div className="royal-ribbon">
                <TypewriterText
                  text="मेरी प्यारी शायरी ❤️✨"
                  speed={38}
                  showCursor={false}
                />
              </div>
              <span
                className="text-royal-black"
                style={{ fontSize: '0.82rem' }}
              >
                Shayari {shayariIndex + 1} of{' '}
                {CONFIG.greetingCard.shayaris.length}
              </span>
            </div>

            <div
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '14px 4px',
              }}
            >
              <p
                className="text-royal-gold font-serif-royal"
                style={{
                  fontSize: '1.12rem',
                  lineHeight: 1.85,
                  whiteSpace: 'pre-line',
                }}
              >
                {shayariTypewriter.displayed}
                {!shayariTypewriter.done && <span className="type-cursor" />}
              </p>
            </div>

            {shayariIndex + 1 < CONFIG.greetingCard.shayaris.length ? (
              <button
                type="button"
                className="btn-gold-3d full-width"
                onClick={handleNextShayari}
              >
                {CONFIG.greetingCard.nextShayariButton}
              </button>
            ) : (
              <button
                type="button"
                className="btn-gold-3d full-width"
                onClick={handleReplayAll}
              >
                {CONFIG.greetingCard.replayButton}
              </button>
            )}
          </div>
        </main>
      )}
    </div>
  );
}
