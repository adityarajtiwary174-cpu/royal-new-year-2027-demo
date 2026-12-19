export const CONFIG = {
  // ========================================================
  // DEMO / REAL CLIENT TOGGLE
  // true  => Quiz questions ke neeche Demo Hint brackets mein dikhega
  // false => Saare Demo Hints completely hide ho jayenge (Real Order Mode)
  // ========================================================
  isDemo: true,

  // Optional custom MP3/audio link (khali chhodne par built-in Web Audio New Year Music-Box chalega)
  customMusicUrl: '',

  // ========================================================
  // STAGE 1: ROYAL WELCOME PAGE
  // ========================================================
  welcome: {
    goldLine: 'Hello👋 mere kuchhu puchhu, Saurabh🤗😙.',
    blackLine:
      'Ye mini surprise website sirf tumhare liye 🫵, niche wale button par click karke apna surprise dekho 👇👇',
    buttonText: 'अपना सरप्राइज देखो ✨',
  },

  // ========================================================
  // STAGE 2: 3-QUESTION INTERACTIVE ROYAL QUIZ
  // ========================================================
  quiz: {
    ribbonHeading: 'सरप्राइज देखने से पहले हमारे इन 3 सवालों का जवाब दो ✨',
    wrongFeedback:
      'अरे नहीं! तुमने जो जवाब चुना है वो गलत है 😅 अब दूसरी बार कोशिश करो!',
    correctFeedback: 'बिल्कुल सही जवाब! 😍✨',
    questions: [
      {
        question: 'Ham sabse phle kis sal me mile the?',
        options: ['2025', '2026', '2023', '2022'],
        correctIndex: 0,
        demoHint:
          'Demo Hint: 2025 — रियल ऑर्डर में कोई हिंट नहीं होगा, उन्हें खुद सॉल्व करना होगा',
      },
      {
        question: 'Maine sabse phle tumhe kya gift kiya tha?',
        options: ['Watch', 'Bracelet', 'Rose Bouquet', 'Goggles'],
        correctIndex: 3,
        demoHint: 'Demo Hint: Goggles — सिर्फ़ डेमो लिंक में',
      },
      {
        question: 'Hum sabse phle kaha mile the?',
        options: ['Market me', 'Garden me', 'Beach pe', 'School me'],
        correctIndex: 3,
        demoHint: 'Demo Hint: School me — सिर्फ़ डेमो लिंक में',
      },
    ],
  },

  // ========================================================
  // STAGE 4 & 5: 2026 CASTLE & GOLDEN STONE-ARCH DOOR
  // ========================================================
  castle2026: {
    catCaption: 'Follow Me! चलो 2026 की प्यारी यादों के महल में चलते हैं 🐾✨',
  },
  door2026: {
    nameplate: 'Hamara 2026 ka Golden Memories',
    instruction: 'इस 2026 गोल्डन मेमोरीज के दरवाज़े पर क्लिक करके इसे खोलो ✨',
  },

  // ========================================================
  // STAGE 6: 3D VINTAGE BROWN DIARY & 6 GOLDEN MEMORIES
  // Photos path: public/photos/1.jpg ... 6.jpg
  // ========================================================
  diary: {
    coverTitle: 'Our 2026 Diary',
    coverSubtitle: 'Tap on the diary to see our Golden Memories 📖✨',
    leftPageYear: '2026',
    leftPageQuote:
      'Har ek pal jo humne saath bitaya, wo meri zindagi ka sabse khoobsurat hissa ban gaya ✨',
    rightPagePrompt: 'Es page par tap karke hamari golden memories dekhiye ✨',
    nextButtonText: 'See Next Memory ✨',
    finalButtonText: 'Close Diary & Go to 2027 ✨',
    memories: [
      {
        photo: '/photos/1.jpg',
        title: 'Pehli Pyari Mulakat',
        caption:
          'Jab tum pehli baar mere saamne muskuraye the, us ek pal mein hi meri poori duniya roshan ho gayi thi ✨',
      },
      {
        photo: '/photos/2.jpg',
        title: 'Tumhari Woh Cute Hasi',
        caption:
          'Tumhare saath bitaaya har chhota sa lamha mujhe yaad dilata hai ki sachchi khushi kya hoti hai 💛',
      },
      {
        photo: '/photos/3.jpg',
        title: 'Hamari Sweet Baatein',
        caption:
          'Ghanton bina thake tumhari baatein sunna aur har baat par muskurana — yehi meri sabse pyaari aadat ban gayi hai 😊',
      },
      {
        photo: '/photos/4.jpg',
        title: 'Mera Sabse Khas Sahara',
        caption:
          'Har mushkil waqt mein tumhara hath thaamna mujhe itna sukoon deta hai jo lafzon mein bayan nahi ho sakta 🤗',
      },
      {
        photo: '/photos/5.jpg',
        title: 'Yaadgar Haseen Pal',
        caption:
          'Yeh tasveer sirf ek photo nahi, hamare pyaar, bharose aur 2026 ke sabse khoobsurat ehsaas ki nishani hai 📸✨',
      },
      {
        photo: '/photos/6.jpg',
        title: 'Hamesha Saath Rehne Ka Vaada',
        caption:
          '2026 ki in sabhi sunehri yaadon ko dil mein samet kar, ab chalo milkar 2027 ko aur bhi zyada magical banate hain 👑💛',
      },
    ],
  },

  // ========================================================
  // STAGE 7: CASTLE OF 2027 & GOLDEN DOOR
  // ========================================================
  castle2027: {
    topHeading: 'Welcome to the Castle of 2027',
    doorNameplate: 'Welcome to 2027',
    doorButton: 'Open the Door of 2027 ✨',
  },

  // ========================================================
  // STAGE 8: ROYAL RED-RIBBON ENVELOPE MESSAGE
  // ========================================================
  envelope: {
    ribbonTitle: 'Royal 2027 Blessing 💌',
    paragraph1:
      'A very very very happiest new year🎉✨🎆 to you my prince🤴 Saurabh😊.',
    paragraph2:
      'Mahadev ji🔱 kare ki Aapka 2027 pichhle se bhi jyada khubsurat aur khusiyon😊 se bhara hua ho aur aap es sal bahut jyada khudme progress karo and aapko wo sare achievement🏆 mile jiske aap hakdar ho aur Hamari apke sath 2027 ki memories 2026 ke mukable aur jyada magical✨ ho.',
    authorLine: 'Author😎 :- your cute si jaan Ahana 🤗.',
    autoCloseSeconds: 12,
    nextButtonText: 'आगे बढ़ें ✨',
  },

  // ========================================================
  // STAGE 9 & 10: 2027 HERO & CAKE CUTTING
  // ========================================================
  hero2027: {
    buttonText: '2027 न्यू ईयर का केक इस बटन पर टैप करके काटें 🎂✨',
  },
  cake: {
    cutButtonText: 'केक काटें 🔪🎂',
    celebrationText: 'Happy New Year 2027! 🥂🎉✨',
  },

  // ========================================================
  // STAGE 11 & 12: 3D GREETING CARD & 6 ROMANTIC SHAYARIS
  // ========================================================
  greetingCard: {
    coverTitle: 'Happy New Year 2027',
    coverPrompt: 'यहाँ टैप करके अपने ग्रीटिंग कार्ड को खोलिए 💌',
    page1Line1: 'A very happiest New Year to you again my jaan ☺️',
    page1Line2:
      'Ab niche wale button pe tap karke maine jo pyari pyari shayari aapke liye likha hai use padhiye.',
    page1Button: 'यहाँ पर टैप करके मेरी शायरी पढ़िए ❤️',
    nextShayariButton: 'अगली शायरी देखिए ✨',
    replayButton: 'सरप्राइज फिर से देखें 🔄',
    shayaris: [
      'नया साल आया है नई रोशनी लेकर,\nतेरे नाम कर दूँ हर खुशी अपनी जान देकर।\n2027 में भी बस यही दुआ है रब से,\nमेरा हर दिन शुरू हो तेरी प्यारी मुस्कान देखकर। ✨💛',
      'साल बदलते रहेंगे, मौसम बदलते रहेंगे,\nपर तुम्हारे लिए मेरा प्यार कभी कम नहीं होगा।\nतुम साथ हो तो हर लम्हा जन्नत सा लगता है,\n2027 का हर दिन तुम्हारे संग और भी हसीन होगा। 🌹✨',
      'ना किसी हीरे की चाहत, ना किसी ताज की ख्वाहिश है,\nबस तेरा हाथ मेरे हाथ में हो, इतनी सी गुज़ारिश है।\nइस नए साल में महादेव तुम पर अपनी कृपा बनाए रखें,\nतेरी हर मंज़िल आसान हो, मेरे दिल की यही सिफारिश है। 🔱💛',
      'तुम सिर्फ़ मेरी पसंद नहीं, मेरी सबसे प्यारी आदत हो,\nमेरे हर ख़्वाब, हर दुआ और हर मुस्कान की इबादत हो।\n2026 की यादें तो बस एक खूबसूरत शुरुआत थी,\n2027 में तुम्हें और भी ज़्यादा चाहने की इजाज़त हो। ❤️✨',
      'चाँद-सितारे भी फीके पड़ जाते हैं जब तुम मुस्कुराते हो,\nबिन कहे ही मेरे दिल की हर बात समझ जाते हो।\nनया साल मुबारक हो मेरे प्यारे राजकुमार,\nतुम मेरी ज़िंदगी की सबसे अनमोल सौगात कहलाते हो। 👑💛',
      'हर सुबह तेरे नाम से हो, हर शाम तेरे ख्याल में ढले,\nहम दोनों का ये प्यारा रिश्ता यूं ही उम्र भर फले-फूले।\nहैप्पी न्यू ईयर 2027 मेरी जान,\nहमारी मोहब्बत की कहानी हमेशा चमकती रहे। 🎉❤️✨',
    ],
  },
};
