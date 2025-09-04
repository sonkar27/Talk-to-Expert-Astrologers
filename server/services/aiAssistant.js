// AI Assistant Service for Astrology Platform
// Handles basic astrology questions using pattern matching and predefined responses

const astrologyResponses = {
  // Zodiac Signs
  zodiac: {
    patterns: [
      /what.*sign.*am.*i/i,
      /my.*zodiac.*sign/i,
      /born.*in.*(january|february|march|april|may|june|july|august|september|october|november|december)/i,
      /(aries|taurus|gemini|cancer|leo|virgo|libra|scorpio|sagittarius|capricorn|aquarius|pisces).*traits/i
    ],
    responses: [
      "🌟 Your zodiac sign depends on your birth date! Here are the zodiac sign ranges:\n\n♈ Aries: March 21 - April 19\n♉ Taurus: April 20 - May 20\n♊ Gemini: May 21 - June 20\n♋ Cancer: June 21 - July 22\n♌ Leo: July 23 - August 22\n♍ Virgo: August 23 - September 22\n♎ Libra: September 23 - October 22\n♏ Scorpio: October 23 - November 21\n♐ Sagittarius: November 22 - December 21\n♑ Capricorn: December 22 - January 19\n♒ Aquarius: January 20 - February 18\n♓ Pisces: February 19 - March 20\n\nFor a detailed reading, I'd recommend booking a session with one of our expert astrologers! 🔮"
    ]
  },

  // Compatibility
  compatibility: {
    patterns: [
      /compatible.*with/i,
      /relationship.*compatibility/i,
      /match.*with.*sign/i,
      /love.*compatibility/i
    ],
    responses: [
      "💕 Compatibility in astrology is complex and involves many factors beyond just sun signs! While I can give general guidance, our astrologers provide detailed compatibility readings considering:\n\n🌙 Moon signs\n⬆️ Rising signs\n🪐 Venus and Mars placements\n🏠 House positions\n\nFor accurate relationship insights, I recommend booking a Love & Relationships reading with our experts! 💝"
    ]
  },

  // Career
  career: {
    patterns: [
      /career.*advice/i,
      /job.*prospects/i,
      /professional.*life/i,
      /work.*guidance/i,
      /career.*change/i
    ],
    responses: [
      "🎯 Career guidance is one of our specialties! While I can offer general insights, your career path involves:\n\n💼 10th house analysis\n🌟 Midheaven sign\n🪐 Saturn and Jupiter positions\n⭐ Current planetary transits\n\nOur astrologers can provide detailed career readings to help you navigate professional decisions. Book a Career Guidance session for personalized insights! 📈"
    ]
  },

  // General Astrology
  astrology: {
    patterns: [
      /how.*astrology.*work/i,
      /what.*is.*astrology/i,
      /believe.*in.*astrology/i,
      /astrology.*accurate/i
    ],
    responses: [
      "🌌 Astrology is an ancient practice that studies the correlation between celestial movements and earthly events. It's a symbolic language that can provide insights into:\n\n✨ Personality traits\n🔄 Life cycles and timing\n🌱 Personal growth opportunities\n💫 Relationship dynamics\n\nOur experienced astrologers combine traditional knowledge with intuitive insights to provide meaningful guidance. Each reading is personalized to your unique birth chart! 🗺️"
    ]
  },

  // Health
  health: {
    patterns: [
      /health.*astrology/i,
      /medical.*astrology/i,
      /illness.*prediction/i,
      /health.*problems/i
    ],
    responses: [
      "🏥 Important: Our astrologers provide guidance for wellness and lifestyle insights, but we don't diagnose medical conditions or replace professional healthcare.\n\nAstrology can offer insights into:\n🌿 General wellness tendencies\n⚖️ Mind-body balance\n🌙 Stress management timing\n💪 Energy cycles\n\nFor health concerns, please consult qualified medical professionals. Our readings complement but don't replace medical advice! 💙"
    ]
  },

  // Pricing
  pricing: {
    patterns: [
      /how.*much.*cost/i,
      /price.*for.*reading/i,
      /rates.*for.*session/i,
      /cost.*of.*consultation/i
    ],
    responses: [
      "💰 Our pricing varies by astrologer and session type:\n\n⭐ Basic Reading: Starting from $45/hour\n🔮 Detailed Analysis: $50-60/hour\n💕 Relationship Reading: $55/hour\n🎯 Career Guidance: $50/hour\n\n✨ New clients get 50% off their first session!\n📞 24/7 availability\n💯 100% satisfaction guarantee\n\nCheck out our 'Meet Our Astrologers' section to see individual rates and specialties! 🌟"
    ]
  },

  // Booking
  booking: {
    patterns: [
      /how.*to.*book/i,
      /schedule.*session/i,
      /book.*appointment/i,
      /make.*booking/i
    ],
    responses: [
      "📅 Booking is easy! Here's how:\n\n1️⃣ Browse our astrologers in the 'Meet Our Astrologers' section\n2️⃣ Click on your preferred astrologer\n3️⃣ Choose your session type and time\n4️⃣ Complete payment securely\n5️⃣ Join your session via chat or video call\n\n🎁 First-time clients get 50% off!\n⏰ Sessions available 24/7\n💬 Chat, video, or phone options\n\nReady to get started? Click 'Book Session' on any astrologer's profile! ✨"
    ]
  }
};

const generalResponses = [
  "🌟 That's an interesting question! For the most accurate and personalized guidance, I'd recommend speaking with one of our expert astrologers who can provide detailed insights based on your birth chart.",
  "✨ While I can help with basic questions, our professional astrologers can give you much more detailed and personalized insights. Would you like to book a session?",
  "🔮 That's a great astrology question! Our experienced astrologers would be able to give you a comprehensive answer based on your unique birth details."
];

const greetings = [
  "👋 Hello! I'm your AI assistant. I can help with basic astrology questions or guide you to book a session with our expert astrologers. What would you like to know?",
  "🌟 Hi there! I'm here to help with astrology questions and assist you in finding the perfect astrologer for your needs. How can I help you today?",
  "✨ Welcome! I can answer basic astrology questions or help you book a consultation with our professional astrologers. What's on your mind?"
];

const farewells = [
  "🌟 Thank you for chatting! If you need more personalized guidance, don't forget to book a session with our expert astrologers. Have a magical day! ✨",
  "✨ It was great helping you! For deeper insights, consider booking a reading with one of our professional astrologers. Wishing you clarity and light! 🌙",
  "🔮 Thanks for the chat! Remember, our astrologers are here 24/7 for personalized readings. Take care and may the stars guide you! ⭐"
];

export class AIAssistant {
  constructor() {
    this.responses = astrologyResponses;
    this.conversationHistory = new Map();
  }

  // Process user message and generate AI response
  async processMessage(message, userId = null) {
    const normalizedMessage = message.toLowerCase().trim();
    
    // Handle greetings
    if (this.isGreeting(normalizedMessage)) {
      return this.getRandomResponse(greetings);
    }

    // Handle farewells
    if (this.isFarewell(normalizedMessage)) {
      return this.getRandomResponse(farewells);
    }

    // Find matching response category
    for (const [category, data] of Object.entries(this.responses)) {
      for (const pattern of data.patterns) {
        if (pattern.test(message)) {
          return this.getRandomResponse(data.responses);
        }
      }
    }

    // If no specific match found, return general response
    return this.getRandomResponse(generalResponses);
  }

  isGreeting(message) {
    const greetingPatterns = [
      /^(hi|hello|hey|greetings|good morning|good afternoon|good evening)/i,
      /^help$/i,
      /^start$/i
    ];
    return greetingPatterns.some(pattern => pattern.test(message));
  }

  isFarewell(message) {
    const farewellPatterns = [
      /^(bye|goodbye|see you|thanks|thank you|exit|quit)/i,
      /^(good night|take care|farewell)/i
    ];
    return farewellPatterns.some(pattern => pattern.test(message));
  }

  getRandomResponse(responses) {
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // Check if message is asking for AI assistant
  static shouldTriggerAI(message) {
    const aiTriggers = [
      /^(ai|assistant|bot|help)/i,
      /quick.*question/i,
      /simple.*question/i,
      /basic.*question/i,
      /general.*question/i
    ];
    return aiTriggers.some(pattern => pattern.test(message));
  }

  // Get AI assistant introduction
  static getIntroduction() {
    return "🤖 AI Assistant activated! I can help with:\n\n🌟 Basic astrology questions\n💫 Zodiac sign information\n💕 General compatibility info\n🎯 Career guidance basics\n💰 Pricing information\n📅 Booking assistance\n\nFor detailed personal readings, I'll connect you with our expert astrologers! What would you like to know? ✨";
  }
}

export default AIAssistant;
