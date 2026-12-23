export function calculateBmi(heightCm, weightKg) {
  const heightM = heightCm / 100
  const raw = weightKg / (heightM * heightM)
  const bmi = Number(raw.toFixed(1))

  if (bmi < 18.5) {
    return {
      bmi: bmi.toFixed(1),
      category: 'UNDERWEIGHT',
      accent: '#38bdf8',
      interpretation:
        'Your body weight is lower than the normal range. Consider a balanced, nutrient-rich diet.',
    }
  }

  if (bmi < 25) {
    return {
      bmi: bmi.toFixed(1),
      category: 'NORMAL',
      accent: '#24d876',
      interpretation:
        'You have a normal body weight. Keep up your healthy lifestyle!',
    }
  }

  if (bmi < 30) {
    return {
      bmi: bmi.toFixed(1),
      category: 'OVERWEIGHT',
      accent: '#fbbf24',
      interpretation:
        'Your body weight is slightly above the normal range. Regular exercise can help.',
    }
  }

  return {
    bmi: bmi.toFixed(1),
    category: 'OBESE',
    accent: '#f87171',
    interpretation:
      'Your BMI is in the obese range. Consider consulting a healthcare professional for personalized guidance.',
  }
}
