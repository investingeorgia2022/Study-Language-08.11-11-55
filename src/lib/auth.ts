
import { useSyncExternalStore } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

type AuthState = {
  ready: boolean;
  user: User | null;
};

const SERVER_STATE: AuthState = {
  ready: false,
  user: null,
};

let state: AuthState = SERVER_STATE;
let started = false;
let onAuthEvent: (event: string) => void = () => {};

const subscribers = new Set<() => void>();

function setAuthState(next: AuthState) {
  state = next;
  subscribers.forEach((callback) => callback());
}

export function startAuth(
  onChange: (event: string) => void,
): () => void {
  onAuthEvent = onChange;

  if (!started) {
    started = true;

    supabase.auth.onAuthStateChange((event, session) => {
      const allowedEvents = [
        "INITIAL_SESSION",
        "SIGNED_IN",
        "SIGNED_OUT",
        "USER_UPDATED",
        "PASSWORD_RECOVERY",
        "TOKEN_REFRESHED",
      ];

      if (!allowedEvents.includes(event)) return;

      setAuthState({
        ready: true,
        user: session?.user ?? null,
      });

      onAuthEvent(event);
    });
  }

  // Do not unsubscribe during React StrictMode cleanup.
  return () => {};
}

export function useAuth(): AuthState {
  return useSyncExternalStore(
    (callback) => {
      subscribers.add(callback);
      return () => subscribers.delete(callback);
    },
    () => state,
    () => SERVER_STATE,
  );
}

export function safePath(path: string | undefined): string {
  if (
    path &&
    path.startsWith("/") &&
    !path.startsWith("//") &&
    !path.includes("\\")
  ) {
    return path;
  }

  return "/exchange";
}
2
