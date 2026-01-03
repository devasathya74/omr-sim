// Built-in AI analysis generator for exam reports

interface ScoreStats {
  c: number; // correct
  w: number; // wrong
  s: number; // skipped
  totalScore: string | number;
}

export function generateAIInsights(
  numQuestions: number,
  timeTaken: number, // in seconds
  stats: ScoreStats
): string {
  const totalAnswered = stats.c + stats.w;
  const accuracy = totalAnswered > 0 ? (stats.c / totalAnswered) * 100 : 0;
  const avgTimePerQuestion = timeTaken / numQuestions;
  const speedRating = getSpeedRating(avgTimePerQuestion);
  const accuracyRating = getAccuracyRating(accuracy);

  let insights: string[] = [];

  // Speed Analysis
  if (speedRating === 'fast') {
    insights.push('**⚡ गति (Speed):** बहुत अच्छी गति है! लेकिन ध्यान रखें कि जल्दी में गलती न हो।');
  } else if (speedRating === 'optimal') {
    insights.push('**⚡ गति (Speed):** आपकी गति संतुलित है। यह सटीकता के लिए अच्छा है।');
  } else {
    insights.push('**⚡ गति (Speed):** थोड़ा और तेज़ करने की ज़रूरत है। दैनिक अभ्यास से गति बढ़ेगी।');
  }

  // Accuracy Analysis
  if (accuracyRating === 'excellent') {
    insights.push(`**🎯 सटीकता (Accuracy):** उत्कृष्ट! ${accuracy.toFixed(1)}% सटीकता बहुत अच्छी है। ऐसे ही रखें!`);
  } else if (accuracyRating === 'good') {
    insights.push(`**🎯 सटीकता (Accuracy):** अच्छा प्रदर्शन (${accuracy.toFixed(1)}%)। अवधारणाओं को संशोधित करके ९०%+ तक ले जा सकते हैं।`);
  } else if (accuracyRating === 'average') {
    insights.push(`**🎯 सटीकता (Accuracy):** ${accuracy.toFixed(1)}% ठीक है, पर सुधार आवश्यक है। गलत प्रश्नों को दोबारा हल करें।`);
  } else {
    insights.push(`**🎯 सटीकता (Accuracy):** ${accuracy.toFixed(1)}% कमज़ोर है। अवधारणाओं को स्पष्ट करें और बुनियादी बातों पर ध्यान केंद्रित करें।`);
  }

  // Skipped Questions Analysis
  if (stats.s > numQuestions * 0.3) {
    insights.push(`**📝 छोड़े गए सवाल:** ${stats.s} प्रश्न छोड़े। प्रयास करने से आत्मविश्वास बढ़ेगा, अनुमान भी लगा सकते हैं यदि नकारात्मक अंकन नहीं है।`);
  } else if (stats.s > 0) {
    insights.push(`**📝 छोड़े गए सवाल:** ${stats.s} प्रश्न छोड़े। सही रणनीति है - संदेह में छोड़ना अच्छा है।`);
  } else {
    insights.push('**📝 छोड़े गए सवाल:** कोई प्रश्न नहीं छोड़ा - बहुत अच्छा! आत्मविश्वास दिखा रहे हो।');
  }

  // Overall Suggestion
  const suggestions = generateSuggestions(speedRating, accuracyRating, stats, numQuestions);
  insights.push(`**💡 सुझाव:** ${suggestions}`);

  // Format as HTML
  return insights.map(insight => `<div style="margin: 0.75rem 0;">${insight}</div>`).join('');
}

function getSpeedRating(avgTime: number): 'fast' | 'optimal' | 'slow' {
  if (avgTime < 45) return 'fast';
  if (avgTime < 75) return 'optimal';
  return 'slow';
}

function getAccuracyRating(accuracy: number): 'excellent' | 'good' | 'average' | 'poor' {
  if (accuracy >= 90) return 'excellent';
  if (accuracy >= 70) return 'good';
  if (accuracy >= 50) return 'average';
  return 'poor';
}

function generateSuggestions(
  speedRating: string,
  accuracyRating: string,
  stats: ScoreStats,
  numQuestions: number
): string {
  const suggestions: string[] = [];

  // Speed-based suggestions
  if (speedRating === 'slow') {
    suggestions.push('समय प्रबंधन पर काम करें - टाइमर लगाकर अभ्यास करें');
  } else if (speedRating === 'fast' && accuracyRating === 'poor') {
    suggestions.push('गति अच्छी है पर सटीकता पर ध्यान केंद्रित करें - गुणवत्ता मात्रा से अधिक');
  }

  // Accuracy-based suggestions
  if (accuracyRating === 'poor' || accuracyRating === 'average') {
    suggestions.push('गलत जवाबों का विश्लेषण करें और कमज़ोर विषयों की पहचान करें');
  }

  // Skipped questions suggestions
  if (stats.s > numQuestions * 0.4) {
    suggestions.push('ज़्यादा छोड़ रहे हो - थोड़ा जोखिम लेकर प्रयास करें');
  }

  // Balanced approach
  if (suggestions.length === 0) {
    suggestions.push('अच्छे जा रहे हो! नियमित अभ्यास से और सुधार कर सकते हो');
  }

  return suggestions.join('. ') + '.';
}
