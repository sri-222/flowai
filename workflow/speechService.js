const transcripts = {
  smartbottle:
    'The team discussed a new product called SmartBottle. The product tracks water intake and connects to a mobile app. The design team will finalize the UI next week. The development team will start backend integration. The marketing team will prepare the launch campaign. The product launch is planned for next quarter and the target audience is fitness users.',
  default:
    'The leadership team reviewed quarterly goals, identified process gaps, and committed to improving collaboration. Follow-ups include sharing the updated roadmap, collecting KPI data, and confirming resourcing with key architects.'
};

function simulateSpeechToText({ filename = '', fallback = '' } = {}) {
  if (fallback && fallback.trim().length > 0) {
    return fallback.trim();
  }

  const normalized = (filename || '').toLowerCase();
  if (normalized.includes('smart')) {
    return transcripts.smartbottle;
  }

  if (normalized.includes('roadmap')) {
    return transcripts.default;
  }

  return transcripts.smartbottle;
}

module.exports = {
  simulateSpeechToText
};
