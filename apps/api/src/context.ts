/** API context types */

import type { Env, User, Session } from './types';

export type AuthVariables = {
  user: User;
  session: Session;
};

export type ApiContext = {
  Bindings: Env;
  Variables: AuthVariables;
};

export type PublicContext = {
  Bindings: Env;
};