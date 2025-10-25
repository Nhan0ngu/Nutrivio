// src/services/firestoreFoods.ts
import firestore, { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

export type Dish = {
  id: string;
  name: string;
  image?: string;
  desc?: string;
  group?: 'loss' | 'gain' | 'balance' | 'vegan';
  calories?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  ingredients?: string[];
  steps?: string[];
  createdAt?: any;
  updatedAt?: any;
};

function normalizeDoc(
  d: FirebaseFirestoreTypes.QueryDocumentSnapshot<FirebaseFirestoreTypes.DocumentData>
): Dish {
  const raw: any = d.data();
  return {
    id: raw?.id ?? d.id,
    name: raw?.name ?? '',
    image: raw?.image ?? '',
    desc: raw?.desc ?? '',
    group: raw?.group,
    calories: Number(raw?.calories ?? raw?.kcal ?? 0),
    protein: Number(raw?.protein ?? 0),
    carbs: Number(raw?.carbs ?? 0),
    fat: Number(raw?.fat ?? 0),
    ingredients: Array.isArray(raw?.ingredients) ? raw.ingredients : [],
    steps: Array.isArray(raw?.steps) ? raw.steps : [],
    createdAt: raw?.createdAt,
    updatedAt: raw?.updatedAt,
  };
}

export async function getFoodsByGroup(
  group: 'loss' | 'gain' | 'balance' | 'vegan'
): Promise<Dish[]> {
  try {
    const snap = await firestore()
      .collection('foods')
      .where('group', '==', group)
      .get();

    return snap.docs.map(normalizeDoc);
  } catch (err) {
    console.error('getFoodsByGroup error:', err);
    return [];
  }
}

export async function getDishById(id: string): Promise<Dish | null> {
  try {
    const snap = await firestore()
      .collection('foods')
      .where('id', '==', id)
      .limit(1)
      .get();

    if (snap.empty) return null;
    return normalizeDoc(snap.docs[0]);
  } catch (err) {
    console.error('getDishById error:', err);
    return null;
  }
}

export async function searchFoodsByText(
  text: string,
  group?: 'loss' | 'gain' | 'balance' | 'vegan'
): Promise<Dish[]> {
  const q = text.trim().toLowerCase();
  if (!q) return [];

  const snap = group
    ? await firestore().collection('foods').where('group', '==', group).get()
    : await firestore().collection('foods').get();

  const all = snap.docs.map(normalizeDoc);
  return all.filter(
    (x) =>
      (x.name ?? '').toLowerCase().includes(q) ||
      (x.desc ?? '').toLowerCase().includes(q)
  );
}
