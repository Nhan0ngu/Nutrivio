// src/utils/nutrition.ts
export type Goal = 'loss' | 'gain' | 'balance' | 'vegan';
export type Gender = 'male' | 'female';
export type Activity =
  | 'sedentary'     // ít vận động
  | 'light'         // nhẹ (1-3 buổi/tuần)
  | 'moderate'      // vừa (3-5 buổi/tuần)
  | 'active';       // nặng (6-7 buổi/tuần)

export type PersonalInfo = {
  gender: Gender;
  age: number;        // năm
  heightCm: number;
  weightKg: number;
  activity: Activity;
};

export type Targets = {
  calories: number;
  carbsG: number;
  proteinG: number;
  fatG: number;
};

export const activityMultiplier: Record<Activity, number> = {
  sedentary : 1.2,
  light     : 1.375,
  moderate  : 1.55,
  active    : 1.725,
};

// Mifflin–St Jeor
export function calcBMR({ gender, age, heightCm, weightKg }: PersonalInfo) {
  if (gender === 'male')   return 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  /* female */             return 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
}

export function calcTDEE(info: PersonalInfo) {
  return calcBMR(info) * activityMultiplier[info.activity];
}

function round(n: number) {
  return Math.round(n);
}

// Tạo mục tiêu theo goal
export function planFromGoal(goal: Goal, info: PersonalInfo): Targets {
  const tdee = calcTDEE(info);

  // điều chỉnh kcal theo mục tiêu
  const adjCalories =
    goal === 'loss'    ? tdee * 0.8  // -20%
  : goal === 'gain'    ? tdee * 1.15 // +15%
  :                      tdee;        // balance / vegan

  // protein g/kg theo mục tiêu
  const proteinPerKg =
    goal === 'gain'    ? 2.0
  : goal === 'loss'    ? 1.8
  : /* balance/vegan */ 1.6;

  const proteinG = proteinPerKg * info.weightKg;

  // fat mặc định 25% kcal
  const fatKcal = adjCalories * 0.25;
  const fatG = fatKcal / 9;

  // carbs = còn lại
  const proteinKcal = proteinG * 4;
  const carbsKcal = Math.max(adjCalories - proteinKcal - fatKcal, 0);
  const carbsG = carbsKcal / 4;

  return {
    calories: round(adjCalories),
    carbsG  : round(carbsG),
    proteinG: round(proteinG),
    fatG    : round(fatG),
  };
}
