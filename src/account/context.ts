import { createContext, useContext } from 'react';
import type { FluxaProfile, Session } from './api';

export type Account = {
  session: Session;
  profiles: FluxaProfile[];
  asset: (file: string) => string;
};

export const AccountContext = createContext<Account>(null as unknown as Account);
export const useAccount = () => useContext(AccountContext);
