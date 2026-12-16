export type Goal = "hipertrofia" | "manutencao" | "emagrecimento";
export type Diet = "onivoro" | "vegetariano" | "ovolacto" | "vegano";
export type TrainTime = 20 | 40 | 60;
export type Sex = "masculino" | "feminino";
export type Activity = "sedentario" | "leve" | "moderado" | "alto";

export interface DensifyInput {
  goal: Goal;
  diet: Diet;
  time: TrainTime;
  sex: Sex;
  age: number;
  height: number;
  weight: number;
  activity: Activity;
}

export interface DensifyResult {
  bmr: number;
  tdee: number;
  kcal: number;
  adjustment: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  water: number;
  proteinPerKg: number;
  trainDays: number;
  effectiveSetsPerSession: number;
  weeklyEffectiveSets: number;
  restWindow: string;
  proteinPct: number;
  carbsPct: number;
  fatPct: number;
}

const ACTIVITY_FACTOR: Record<Activity, number> = {
  sedentario: 1.2,
  leve: 1.375,
  moderado: 1.55,
  alto: 1.725,
};

const BASE_PROTEIN_PER_KG: Record<Goal, number> = {
  hipertrofia: 1.8,
  manutencao: 1.6,
  emagrecimento: 2.0,
};

const DIET_PROTEIN_BOOST: Record<Diet, number> = {
  onivoro: 0,
  vegetariano: 0.05,
  ovolacto: 0.03,
  vegano: 0.1,
};

const TRAIN_DAYS: Record<TrainTime, Record<Goal, number>> = {
  20: { hipertrofia: 5, manutencao: 4, emagrecimento: 5 },
  40: { hipertrofia: 4, manutencao: 3, emagrecimento: 4 },
  60: { hipertrofia: 3, manutencao: 3, emagrecimento: 3 },
};

const SETS_BY_TIME: Record<TrainTime, { sets: number; rest: string }> = {
  20: { sets: 9, rest: "45–60s" },
  40: { sets: 14, rest: "75–90s" },
  60: { sets: 18, rest: "90–120s" },
};

export function computeDensifyProtocol(input: DensifyInput): DensifyResult {
  const age = Math.max(16, Math.min(80, Math.round(input.age)));
  const height = Math.max(135, Math.min(220, Math.round(input.height)));
  const weight = Math.max(40, Math.min(180, Math.round(input.weight)));

  // Mifflin-St Jeor Equation
  const bmrRaw =
    10 * weight + 6.25 * height - 5 * age + (input.sex === "masculino" ? 5 : -161);
  const bmr = Math.round(bmrRaw);
  const tdee = Math.round(bmrRaw * ACTIVITY_FACTOR[input.activity]);

  let adjustment = 0;
  if (input.goal === "hipertrofia") {
    adjustment = Math.max(180, Math.min(350, Math.round(tdee * 0.1)));
  } else if (input.goal === "emagrecimento") {
    adjustment = Math.max(-650, Math.min(-300, Math.round(tdee * -0.18)));
  }

  const kcal = Math.max(1250, tdee + adjustment);
  const proteinPerKg = Number(
    (BASE_PROTEIN_PER_KG[input.goal] + DIET_PROTEIN_BOOST[input.diet]).toFixed(2)
  );
  const protein = Math.round(weight * proteinPerKg);
  const fat = Math.max(38, Math.round((kcal * 0.25) / 9));
  const carbs = Math.max(55, Math.round((kcal - protein * 4 - fat * 9) / 4));
  const fiber = Math.round((kcal / 1000) * 14);
  const water = Number(((weight * 35 + input.time * 10) / 1000).toFixed(1));

  const totalMacroKcal = protein * 4 + carbs * 4 + fat * 9;
  const proteinPct = Math.round(((protein * 4) / totalMacroKcal) * 100);
  const fatPct = Math.round(((fat * 9) / totalMacroKcal) * 100);
  const carbsPct = Math.max(0, 100 - proteinPct - fatPct);

  const trainDays = TRAIN_DAYS[input.time][input.goal];
  const { sets, rest } = SETS_BY_TIME[input.time];

  return {
    bmr,
    tdee,
    kcal,
    adjustment,
    protein,
    carbs,
    fat,
    fiber,
    water,
    proteinPerKg,
    trainDays,
    effectiveSetsPerSession: sets,
    weeklyEffectiveSets: sets * trainDays,
    restWindow: rest,
    proteinPct,
    carbsPct,
    fatPct,
  };
}
