// src/navigation/types.ts
export type RootStackParamList = {
  // Auth
  Login: undefined;
  Register: undefined;
  Forgot: undefined;

  // Onboarding
  Goals: undefined;
  PersonalInfo: undefined;
  ReviewTargets: undefined;

  // Tabs container
  Main: undefined;

  // Boot
  __boot: undefined;

  // Global routes
  Premium: undefined;
  ProfileMenu: undefined;
  ProfileAdd: undefined;
  ProfileEdit: undefined;
  Support: undefined;

  // Detail
  DishDetail: { id: string };
  RecipeSteps: { id: string };
};

export type MainTabParamList = {
  Home: undefined;
  Feeds: undefined;
  Favorites: undefined;
  Profile: { email?: string } | undefined;
};

export type FeedsStackParamList = {
  FeedsHome: undefined;
  DishDetail: { id: string };
  RecipeSteps: { id: string };
};
