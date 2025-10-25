import React, {createContext, useContext, useMemo} from 'react';

type Ctx = {
  user: null;
  loading: boolean;
  signIn: (e:string,p:string)=>Promise<void>;
  signUp: (e:string,p:string)=>Promise<void>;
  signOut: ()=>Promise<void>;
  resetPassword: (e:string)=>Promise<void>;
  upsertUserProfile: (_?:any)=>Promise<void>;
  requireVerified: ()=>Promise<boolean>;
  resendVerification: ()=>Promise<void>;
};

const Ctx = createContext<Ctx>(null as any);
export const useAuth = () => useContext(Ctx);

export default function AuthProvider({children}:{children:React.ReactNode}) {
  const value = useMemo<Ctx>(()=>({
    user: null,
    loading: false,
    signIn: async()=>{ throw new Error('Auth (mock): disabled'); },
    signUp: async()=>{ throw new Error('Auth (mock): disabled'); },
    signOut: async()=>{},
    resetPassword: async()=>{},
    upsertUserProfile: async()=>{},
    requireVerified: async()=>false,
    resendVerification: async()=>{},
  }),[]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
