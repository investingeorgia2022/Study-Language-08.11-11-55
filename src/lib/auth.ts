
// Signed-in user for the whole app. One auth listener, started from __root.
import { useSyncExternalStore } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

type S = { ready: boolean; user: User | null };

const SERVER: S = { ready: false, user: null };

let state: S = SERVER;
let started = false;

const subs = new Set<() => void>();

const set = (n: S) => {
  state = n;
  subs.forEach((f) => f());
};

export function startAuth(onChange: (event: string) => void): () => void {
  if (started) return () => {};

  started = true;
  let active = true;
  let settledByEvent = false;

  void supabase.auth
    .getUser()
    .then(({ data }) => {
      if (active && !settledByEvent) {
        set({ ready: true, user: data.user ?? null });
      }
    })
    .catch(() => {
      if (active && !settledByEvent) {
        set({ ready: true, user: null });
      }
    });

  const { data } = supabase.auth.onAuthStateChange((event, session) => {
    const allowedEvents = [
      "INITIAL_SESSION",
      "SIGNED_IN",
      "SIGNED_OUT",
      "USER_UPDATED",
      "PASSWORD_RECOVERY",
      "TOKEN_REFRESHED",
    ];

    if (!allowedEvents.includes(event)) return;

    settledByEvent = true;

    set({
      ready: true,
      user: session?.user ?? null,
    });

    onChange(event);
  });

  return () => {
    active = false;
    data.subscription.unsubscribe();
    started = false;
  };
}

export function useAuth(): S {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => state,
    () => SERVER,
  );
}

/** Same-origin path only; anything else falls back to /exchange. */
export function safePath(p: string | undefined) {
  return p && p.startsWith("/") && !p.startsWith("//")
    ? p
    : "/exchange";
}

