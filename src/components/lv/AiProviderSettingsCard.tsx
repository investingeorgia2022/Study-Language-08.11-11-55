// Administrative AI Provider Settings UI (/settings):
// - Authenticated administrator-only client view backed by /api/ai-provider-settings*
// - Never stores API keys in browser storage, cookies, or logs
// - Live model selection strictly from Google Gemini models accessible to the configured key
// - Separate, honest live connection, generation model, and transcription model diagnostics
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
  Volume2,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import {
  DEFAULT_GENERATION_MODEL,
  DEFAULT_TRANSCRIPTION_MODEL,
  RECOMMENDED_GENERATION_MODELS,
  type AccessibleGeminiModel,
  type AiConnectionTestResult,
  type AiDiagnosticStatus,
  type AiProviderSettingsView,
} from "@/lib/ai-provider-settings";
import { useAuth } from "@/lib/auth";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const STATUS_LABEL: Record<AiDiagnosticStatus, string> = {
  connected: "დაკავშირებულია",
  missing_credentials: "გასაღები არ არის",
  invalid_credentials: "არასწორი გასაღები",
  permission_denied: "წვდომა აკრძალულია",
  model_not_found: "მოდელი ვერ მოიძებნა",
  rate_limited: "ლიმიტი ამოიწურა",
  timeout: "დრო ამოიწურა",
  provider_unavailable: "სერვისი მიუწვდომელია",
};

function statusTone(status: AiDiagnosticStatus | null): "ok" | "warn" | "err" | "idle" {
  if (!status) return "idle";
  if (status === "connected") return "ok";
  if (status === "missing_credentials") return "idle";
  if (status === "rate_limited" || status === "timeout") return "warn";
  return "err";
}

function StatusBadge({ status, label }: { status: AiDiagnosticStatus | null; label: string }) {
  const tone = statusTone(status);
  return (
    <Badge
      variant={tone === "err" ? "destructive" : "outline"}
      className={cn(
        "gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
        tone === "ok" && "border-verified/40 bg-verified/15 text-verified",
        tone === "warn" && "border-warning/40 bg-warning/15 text-warning",
        tone === "idle" && "border-border bg-secondary text-muted-foreground",
      )}
    >
      {tone === "ok" && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
      {tone === "warn" && <AlertTriangle className="h-3.5 w-3.5 shrink-0" />}
      {tone === "err" && <XCircle className="h-3.5 w-3.5 shrink-0" />}
      <span>{label}</span>
    </Badge>
  );
}

function formatTs(iso: string | null | undefined): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

export function AiProviderSettingsCard() {
  const t = useT();
  const auth = useAuth();

  const [loading, setLoading] = useState(false);
  const [accessState, setAccessState] = useState<
    "idle" | "ready" | "unauthenticated" | "session_error" | "forbidden" | "unavailable"
  >("idle");
  const [accessMessage, setAccessMessage] = useState("");
  const [bootstrapAvailable, setBootstrapAvailable] = useState(false);
  const [bootstrapSecret, setBootstrapSecret] = useState("");
  const [bootstrapping, setBootstrapping] = useState(false);
  const [bootstrapError, setBootstrapError] = useState("");
  const [settings, setSettings] = useState<AiProviderSettingsView | null>(null);

  // Ephemeral in-memory form state only (never written to browser storage or cookies)
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [generationModel, setGenerationModel] = useState(DEFAULT_GENERATION_MODEL);
  const [transcriptionModel, setTranscriptionModel] = useState(DEFAULT_TRANSCRIPTION_MODEL);

  const [accessibleModels, setAccessibleModels] = useState<AccessibleGeminiModel[] | null>(null);
  const [modelsError, setModelsError] = useState<string | null>(null);
  const [modelsBusy, setModelsBusy] = useState(false);

  const [saving, setSaving] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [testingScope, setTestingScope] = useState<"all" | "generation" | "transcription" | null>(null);
  const [liveTest, setLiveTest] = useState<AiConnectionTestResult | null>(null);

  const [confirmReplaceOpen, setConfirmReplaceOpen] = useState(false);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const getBearerToken = useCallback(async (): Promise<string | null> => {
    const { data } = await supabase.auth.getSession();
    return data.session?.access_token ?? null;
  }, []);

  const loadSettings = useCallback(async () => {
    if (!auth.ready) return;
    if (!auth.user) {
      setAccessState("unauthenticated");
      setBootstrapAvailable(false);
      setSettings(null);
      return;
    }

    setLoading(true);
    try {
      const token = await getBearerToken();
      if (!token) {
        setAccessState("session_error");
        setAccessMessage(t("სესიის ტოკენი ვერ მოიძებნა. სცადეთ განახლება ან ხელახლა შესვლა."));
        setBootstrapAvailable(false);
        setSettings(null);
        return;
      }

      const res = await fetch("/api/ai-provider-settings", {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
        bootstrapAvailable?: boolean;
        settings?: AiProviderSettingsView;
      };

      if (res.status === 401) {
        setAccessState("session_error");
        setAccessMessage(data.message ?? "");
        setBootstrapAvailable(false);
        return;
      }
      if (res.status === 403) {
        setAccessState("forbidden");
        setAccessMessage(data.message ?? "");
        setBootstrapAvailable(Boolean(data.bootstrapAvailable));
        return;
      }
      if (!res.ok || !data.settings) {
        setAccessState("unavailable");
        setAccessMessage(data.message ?? "");
        setBootstrapAvailable(false);
        return;
      }

      setAccessState("ready");
      setAccessMessage("");
      setBootstrapAvailable(false);
      setBootstrapError("");
      setBootstrapSecret("");
      setSettings(data.settings);
      setGenerationModel(data.settings.generationModel);
      setTranscriptionModel(data.settings.transcriptionModel);
    } catch {
      setAccessState("unavailable");
      setAccessMessage("");
      setBootstrapAvailable(false);
    } finally {
      setLoading(false);
    }
  }, [auth.ready, auth.user, getBearerToken, t]);

  useEffect(() => {
    void loadSettings();
  }, [loadSettings]);

  const handleCopyUserId = async () => {
    if (!auth.user?.id) return;
    try {
      await navigator.clipboard.writeText(auth.user.id);
      toast.success(t("მომხმარებლის ID დაკოპირდა."));
    } catch {
      toast.error(t("კოპირება ვერ მოხერხდა."));
    }
  };

  const handleClaimOwnerAdmin = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = bootstrapSecret.trim();
    if (trimmed.length < 16) {
      setBootstrapError(t("აქტივაციის საიდუმლო კოდი უნდა შეიცავდეს მინიმუმ 16 სიმბოლოს."));
      return;
    }
    setBootstrapping(true);
    setBootstrapError("");
    try {
      const token = await getBearerToken();
      if (!token) {
        setBootstrapError(t("სესიის ტოკენი ვერ მოიძებნა. სცადეთ განახლება ან ხელახლა შესვლა."));
        return;
      }
      const res = await fetch("/api/ai-provider-settings/bootstrap-admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ secret: trimmed }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        bootstrapAvailable?: boolean;
      };
      if (!res.ok || !data.ok) {
        if (typeof data.bootstrapAvailable === "boolean") {
          setBootstrapAvailable(data.bootstrapAvailable);
        }
        const msg = data.message || t("ადმინისტრატორის გააქტიურება ვერ მოხერხდა.");
        setBootstrapError(msg);
        toast.error(msg);
        return;
      }
      setBootstrapSecret("");
      setBootstrapAvailable(false);
      toast.success(t("ადმინისტრატორის უფლება მინიჭებულია."));
      await loadSettings();
    } catch {
      const msg = t("ადმინისტრატორის გააქტიურება ვერ მოხერხდა.");
      setBootstrapError(msg);
      toast.error(msg);
    } finally {
      setBootstrapping(false);
    }
  };

  const fetchAccessibleModels = async () => {
    setModelsBusy(true);
    setModelsError(null);
    try {
      const token = await getBearerToken();
      if (!token) {
        toast.error(t("საჭიროა ადმინისტრატორის ანგარიშით შესვლა."));
        return;
      }
      const trimmedKey = apiKeyInput.trim();
      const res = await fetch("/api/ai-provider-settings/models", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(trimmedKey ? { apiKey: trimmedKey } : {}),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        models?: AccessibleGeminiModel[];
      };
      if (!res.ok || !data.ok) {
        setAccessibleModels(null);
        setModelsError(data.message || t("მოდელების სიის მიღება ვერ მოხერხდა."));
        toast.error(data.message || t("მოდელების სიის მიღება ვერ მოხერხდა."));
        return;
      }
      const list = data.models ?? [];
      setAccessibleModels(list);
      toast.success(t("ჩაიტვირთა {n} ხელმისაწვდომი მოდელი.", { n: list.length }));
    } catch {
      setModelsError(t("მოდელების სიის მიღება ვერ მოხერხდა."));
      toast.error(t("მოდელების სიის მიღება ვერ მოხერხდა."));
    } finally {
      setModelsBusy(false);
    }
  };

  const performSave = async () => {
    setSaving(true);
    try {
      const token = await getBearerToken();
      if (!token) {
        toast.error(t("საჭიროა ადმინისტრატორის ანგარიშით შესვლა."));
        return;
      }
      const trimmedKey = apiKeyInput.trim();
      const res = await fetch("/api/ai-provider-settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...(trimmedKey ? { apiKey: trimmedKey } : {}),
          generationModel,
          transcriptionModel,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        settings?: AiProviderSettingsView;
      };
      if (!res.ok || !data.ok || !data.settings) {
        toast.error(data.message || t("კონფიგურაციის შენახვა ვერ მოხერხდა."));
        return;
      }
      setSettings(data.settings);
      setGenerationModel(data.settings.generationModel);
      setTranscriptionModel(data.settings.transcriptionModel);
      setApiKeyInput("");
      setShowKey(false);
      setLiveTest(null);
      toast.success(t("AI პროვაიდერის კონფიგურაცია შენახულია."));
    } catch {
      toast.error(t("კონფიგურაციის შენახვა ვერ მოხერხდა."));
    } finally {
      setSaving(false);
    }
  };

  const handleSaveClick = () => {
    const trimmedKey = apiKeyInput.trim();
    if (trimmedKey && settings?.hasStoredKey) {
      setConfirmReplaceOpen(true);
      return;
    }
    void performSave();
  };

  const performClearKey = async () => {
    setClearing(true);
    try {
      const token = await getBearerToken();
      if (!token) {
        toast.error(t("საჭიროა ადმინისტრატორის ანგარიშით შესვლა."));
        return;
      }
      const res = await fetch("/api/ai-provider-settings", {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        settings?: AiProviderSettingsView;
      };
      if (!res.ok || !data.ok || !data.settings) {
        toast.error(data.message || t("გასაღების წაშლა ვერ მოხერხდა."));
        return;
      }
      setSettings(data.settings);
      setApiKeyInput("");
      setShowKey(false);
      setAccessibleModels(null);
      setLiveTest(null);
      toast.success(t("შენახული API გასაღები წაიშალა."));
    } catch {
      toast.error(t("გასაღების წაშლა ვერ მოხერხდა."));
    } finally {
      setClearing(false);
      setConfirmClearOpen(false);
    }
  };

  const runProbe = async (scope: "all" | "generation" | "transcription") => {
    setTestingScope(scope);
    try {
      const token = await getBearerToken();
      if (!token) {
        toast.error(t("საჭიროა ადმინისტრატორის ანგარიშით შესვლა."));
        return;
      }
      const trimmedKey = apiKeyInput.trim();
      const res = await fetch("/api/ai-provider-settings/test", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          scope,
          ...(trimmedKey ? { apiKey: trimmedKey } : {}),
          generationModel,
          transcriptionModel,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        test?: AiConnectionTestResult;
        settings?: AiProviderSettingsView;
      };
      if (!res.ok || !data.test) {
        toast.error(data.message || t("კავშირის შემოწმება ვერ მოხერხდა."));
        return;
      }
      setLiveTest(data.test);
      if (data.settings) setSettings(data.settings);
      if (data.test.ok) {
        toast.success(t("შემოწმება წარმატებით დასრულდა."));
      } else {
        toast.error(data.test.message);
      }
    } catch {
      toast.error(t("კავშირის შემოწმება ვერ მოხერხდა."));
    } finally {
      setTestingScope(null);
    }
  };

  const genOptions = (accessibleModels ?? []).filter((m) => m.supportsGeneration);
  const transOptions = (accessibleModels ?? []).filter((m) => m.supportsTranscription);
  const liveGenIds = new Set(genOptions.map((m) => m.id));
  const extraGenOptions = [generationModel, ...RECOMMENDED_GENERATION_MODELS].filter(
    (id, index, arr) => arr.indexOf(id) === index && !liveGenIds.has(id),
  );
  const genVerified = genOptions.some((m) => m.id === generationModel);
  const transVerified = transOptions.some((m) => m.id === transcriptionModel);

  const effectiveStatus = liveTest?.overallStatus ?? settings?.lastTest.status ?? null;
  const effectiveTestedAt = liveTest?.testedAt ?? settings?.lastTest.testedAt ?? null;
  const effectiveMessage = liveTest?.message ?? settings?.lastTest.message ?? null;
  const effectiveGenProbe = liveTest?.generation ?? settings?.lastTest.generation ?? null;
  const effectiveFallbackProbe = liveTest?.generationFallback ?? settings?.lastTest.generationFallback ?? null;
  const effectiveUsedFallback = Boolean(liveTest?.usedFallback ?? settings?.lastTest.usedFallback);
  const effectiveTransProbe = liveTest?.transcription ?? settings?.lastTest.transcription ?? null;
  const effectiveAuthProbe = liveTest?.auth ?? null;

  return (
    <section
      aria-labelledby="ai-provider-settings-heading"
      className="mt-8 rounded-3xl luxury-card p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <KeyRound className="h-5 w-5 shrink-0 text-primary" />
            <h2 id="ai-provider-settings-heading" className="font-display text-xl font-semibold text-foreground">
              {t("AI პროვაიდერის პარამეტრები")}
            </h2>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("Google Gemini API გასაღებისა და მოდელების უსაფრთხო სერვერული მართვა.")}
          </p>
        </div>

        {accessState === "ready" && settings && (
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="rounded-full px-3 py-1 text-xs">
              Google Gemini · {t("გლობალური")}
            </Badge>
            <StatusBadge
              status={effectiveStatus}
              label={effectiveStatus ? t(STATUS_LABEL[effectiveStatus]) : t("შემოწმებული არ არის")}
            />
            {effectiveUsedFallback && effectiveStatus === "connected" && (
              <Badge
                variant="outline"
                className="rounded-full border-warning/40 bg-warning/15 px-3 py-1 text-xs font-medium text-warning"
              >
                {t("Fallback აქტიურია")}
              </Badge>
            )}
          </div>
        )}
      </div>

      {!auth.ready || loading ? (
        <div className="mt-5 flex items-center gap-2 rounded-2xl luxury-surface p-4 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin text-primary" />
          <span>{t("პარამეტრები იტვირთება…")}</span>
        </div>
      ) : accessState === "unauthenticated" ? (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl luxury-surface p-4">
          <div className="min-w-0 space-y-1">
            <p className="font-medium text-foreground">{t("საჭიროა ადმინისტრატორის ანგარიშით შესვლა.")}</p>
            <p className="text-sm text-muted-foreground">
              {t("AI პროვაიდერის გასაღებების ნახვა და შეცვლა შეუძლია მხოლოდ ავტორიზებულ ადმინისტრატორს.")}
            </p>
          </div>
          <Button asChild className="min-h-11 rounded-xl bg-gold text-primary-foreground">
            <Link to="/auth" search={{ redirect: "/settings" }}>
              {t("შესვლა")}
            </Link>
          </Button>
        </div>
      ) : accessState === "session_error" ? (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-warning/35 bg-warning/10 p-4">
          <div className="min-w-0 space-y-1">
            <p className="font-medium text-foreground">{t("სესიის სერვერული შემოწმება ვერ მოხერხდა")}</p>
            <p className="text-sm text-muted-foreground">
              {accessMessage || t("სესიის ტოკენი ვერ მოიძებნა. სცადეთ განახლება ან ხელახლა შესვლა.")}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => void loadSettings()}
              className="min-h-11 rounded-xl"
            >
              <RefreshCw className="h-4 w-4" />
              <span>{t("ხელახლა შემოწმება")}</span>
            </Button>
            <Button asChild className="min-h-11 rounded-xl bg-gold text-primary-foreground">
              <Link to="/auth" search={{ redirect: "/settings" }}>
                {t("ხელახლა შესვლა")}
              </Link>
            </Button>
          </div>
        </div>
      ) : accessState === "forbidden" ? (
        <div className="mt-5 space-y-4 rounded-2xl border border-destructive/30 bg-destructive/10 p-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
            <div className="min-w-0 space-y-1">
              <p className="font-medium text-foreground">{t("წვდომა აკრძალულია")}</p>
              <p className="text-sm text-muted-foreground">
                {t("ეს სექცია ხელმისაწვდომია მხოლოდ სერვერზე დადასტურებული ადმინისტრატორებისთვის.")}
              </p>
            </div>
          </div>

          {auth.user && (
            <div className="rounded-xl border border-border/70 bg-background/80 p-3 text-xs space-y-1.5">
              {auth.user.email && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-muted-foreground">{t("შესული ანგარიში:")}</span>
                  <span dir="ltr" className="font-medium text-foreground">
                    {auth.user.email}
                  </span>
                </div>
              )}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-muted-foreground">{t("მომხმარებლის ID:")}</span>
                <code dir="ltr" className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-foreground">
                  {auth.user.id}
                </code>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => void handleCopyUserId()}
                  className="h-7 px-2 text-xs"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>{t("კოპირება")}</span>
                </Button>
              </div>
            </div>
          )}

          {bootstrapAvailable ? (
            <form onSubmit={(e) => void handleClaimOwnerAdmin(e)} className="space-y-3 rounded-xl border border-border bg-background/90 p-3.5">
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">
                  {t("პროექტის მფლობელის ერთჯერადი აქტივაცია")}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("ადმინისტრატორი ჯერ დაყენებული არ არის. შეიყვანეთ სერვერზე კონფიგურირებული AI_ADMIN_BOOTSTRAP_SECRET კოდი მიმდინარე ანგარიშის გასააქტიურებლად.")}
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="owner-bootstrap-secret" className="text-xs">
                  {t("აქტივაციის საიდუმლო კოდი")}
                </Label>
                <div className="flex flex-wrap gap-2">
                  <Input
                    id="owner-bootstrap-secret"
                    dir="ltr"
                    type="password"
                    autoComplete="off"
                    spellCheck={false}
                    value={bootstrapSecret}
                    onChange={(e) => setBootstrapSecret(e.target.value)}
                    placeholder="AI_ADMIN_BOOTSTRAP_SECRET"
                    className="min-h-10 flex-1 font-mono text-sm"
                  />
                  <Button
                    type="submit"
                    disabled={bootstrapping}
                    className="min-h-10 rounded-xl bg-gold text-primary-foreground"
                  >
                    {bootstrapping ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
                    <span>{t("ადმინისტრატორის გააქტიურება")}</span>
                  </Button>
                </div>
                {bootstrapError && (
                  <p role="alert" className="text-xs text-destructive">
                    {bootstrapError}
                  </p>
                )}
              </div>
            </form>
          ) : (
            <p className="text-xs text-muted-foreground">
              {t("მფლობელის გასააქტიურებლად სერვერზე დაამატეთ AI_ADMIN_EMAILS, AI_ADMIN_USER_IDS ან ჩანაწერი Supabase-ის public.app_admins ცხრილში.")}
            </p>
          )}
        </div>
      ) : accessState === "unavailable" ? (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-warning/35 bg-warning/10 p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
          <div className="min-w-0 space-y-2">
            <div>
              <p className="font-medium text-foreground">{t("სერვერული კონფიგურაცია მიუწვდომელია")}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {accessMessage || t("შეამოწმეთ სერვერული ავთენტიფიკაციისა და დაშიფრული საცავის გარემოს ცვლადები.")}
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => void loadSettings()}
              className="rounded-xl"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>{t("ხელახლა შემოწმება")}</span>
            </Button>
          </div>
        </div>
      ) : settings ? (
        <div className="mt-5 space-y-6">
          {/* Persistence warning if encrypted DB store is not configured */}
          {!settings.persistence.available && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-2xl border border-warning/40 bg-warning/10 p-4 text-sm"
            >
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
              <div className="min-w-0 space-y-1">
                <p className="font-semibold text-foreground">
                  {t("დაშიფრული სერვერული საცავი კონფიგურირებული არ არის")}
                </p>
                <p className="text-muted-foreground">
                  {t("გასაღებები არასოდეს ინახება ღია ტექსტით ან ბრაუზერში. შენახვისთვის დაამატეთ სერვერის გარემოს ცვლადები:")}{" "}
                  <code dir="ltr" className="rounded bg-background/70 px-1.5 py-0.5 text-xs">
                    {settings.persistence.missingConfig.join(", ")}
                  </code>
                </p>
              </div>
            </div>
          )}

          {/* Credentials Block */}
          <div className="rounded-2xl luxury-surface p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-semibold text-foreground">{t("ავტორიზაციის მონაცემები")}</h3>
                <p className="text-xs text-muted-foreground">
                  {settings.credentialSource === "encrypted_store"
                    ? t("გასაღები დაცულია დაშიფრულ სერვერულ საცავში")
                    : settings.credentialSource === "environment_secret"
                      ? t("გასაღები იტვირთება სერვერის გარემოს ცვლადიდან")
                      : t("API გასაღები დაყენებული არ არის")}
                </p>
              </div>
              {settings.maskedKey && (
                <div className="flex flex-wrap items-center gap-2">
                  <code
                    dir="ltr"
                    data-testid="masked-api-key"
                    className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-mono text-foreground"
                  >
                    {settings.maskedKey}
                  </code>
                  {settings.keyUpdatedAt && (
                    <span className="text-xs text-muted-foreground">
                      {formatTs(settings.keyUpdatedAt)}
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="gemini-api-key-input">
                {settings.hasStoredKey ? t("ახალი Gemini API გასაღები (ჩასანაცვლებლად)") : t("Google Gemini API გასაღები")}
              </Label>
              <div className="flex flex-wrap gap-2">
                <div className="relative min-w-0 flex-1">
                  <Input
                    id="gemini-api-key-input"
                    dir="ltr"
                    type={showKey ? "text" : "password"}
                    autoComplete="off"
                    spellCheck={false}
                    value={apiKeyInput}
                    onChange={(e) => setApiKeyInput(e.target.value)}
                    placeholder={settings.maskedKey ? t("შეიყვანე ახალი გასაღები შესაცვლელად…") : "AIza…"}
                    className="min-h-11 pe-11 font-mono text-sm"
                  />
                  <button
                    type="button"
                    aria-label={showKey ? t("გასაღების დამალვა") : t("გასაღების ჩვენება")}
                    onClick={() => setShowKey((prev) => !prev)}
                    className="absolute inset-y-0 end-0 grid w-10 place-items-center text-muted-foreground hover:text-foreground"
                  >
                    {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                {settings.hasStoredKey && (
                  <Button
                    type="button"
                    variant="destructive"
                    disabled={clearing || !settings.persistence.available}
                    onClick={() => setConfirmClearOpen(true)}
                    className="min-h-11 rounded-xl"
                  >
                    {clearing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                    <span>{t("გასაღების წაშლა")}</span>
                  </Button>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                {t("სრული შენახული გასაღები არასოდეს ბრუნდება ბრაუზერში და არ ინახება localStorage-ში.")}
              </p>
            </div>
          </div>

          {/* Models Block */}
          <div className="rounded-2xl luxury-surface p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-semibold text-foreground">{t("მოდელები")}</h3>
                <p className="text-xs text-muted-foreground">
                  {t("მოდელების სია იტვირთება მხოლოდ თქვენი გასაღებისთვის რეალურად ხელმისაწვდომი მოდელებიდან.")}
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={modelsBusy}
                onClick={() => void fetchAccessibleModels()}
                className="min-h-10 rounded-xl"
              >
                {modelsBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
                <span>{t("მოდელების განახლება")}</span>
              </Button>
            </div>

            {modelsError && (
              <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
                {modelsError}
              </p>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="generation-model-select" className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-primary" />
                  <span>{t("გენერაციის მოდელი")}</span>
                </Label>
                <Select value={generationModel} onValueChange={setGenerationModel}>
                  <SelectTrigger id="generation-model-select" dir="ltr" className="min-h-11 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {extraGenOptions.map((id) => (
                      <SelectItem key={id} value={id} dir="ltr">
                        {id} ({t("შეუმოწმებელი")})
                      </SelectItem>
                    ))}
                    {genOptions.map((m) => (
                      <SelectItem key={m.id} value={m.id} dir="ltr">
                        {m.id}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-[11px] text-muted-foreground">
                  {accessibleModels
                    ? genVerified
                      ? t("დადასტურებულია გასაღების მოდელების სიაში.")
                      : t("მოდელი ვერ მოიძებნა მიმდინარე გასაღების სიაში — გადაამოწმეთ ტესტით.")
                    : t("ნაგულისხმევი: gemini-3.5-flash-lite. დააჭირეთ განახლებას ხელმისაწვდომი მოდელების სანახავად.")}
                </p>
                {settings.generationFallbackModel && (
                  <p className="text-[11px] text-muted-foreground">
                    {t("სათადარიგო (Fallback) მოდელი:")}{" "}
                    <code dir="ltr" className="rounded bg-background/70 px-1 py-0.5 font-mono text-[11px]">
                      {settings.generationFallbackModel}
                    </code>
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="transcription-model-select" className="flex items-center gap-1.5">
                  <Volume2 className="h-3.5 w-3.5 text-primary" />
                  <span>{t("ტრანსკრიფციის მოდელი")}</span>
                </Label>
                <Select value={transcriptionModel} onValueChange={setTranscriptionModel}>
                  <SelectTrigger id="transcription-model-select" dir="ltr" className="min-h-11 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {!transVerified && (
                      <SelectItem value={transcriptionModel} dir="ltr">
                        {transcriptionModel} ({t("შეუმოწმებელი")})
                      </SelectItem>
                    )}
                    {transOptions.map((m) => (
                      <SelectItem key={m.id} value={m.id} dir="ltr">
                        {m.id}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-[11px] text-muted-foreground">
                  {accessibleModels
                    ? transVerified
                      ? t("დადასტურებულია გასაღების მოდელების სიაში.")
                      : t("მოდელი ვერ მოიძებნა მიმდინარე გასაღების სიაში — გადაამოწმეთ ტესტით.")
                    : t("ნაგულისხმევი: gemini-3.5-transcribe. Azure აკუსტიკური შეფასება რჩება დამოუკიდებელ სერვისად.")}
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2.5">
            <Button
              type="button"
              disabled={saving || !settings.persistence.available}
              onClick={handleSaveClick}
              className="min-h-11 rounded-xl bg-gold text-primary-foreground shadow-glow"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
              <span>{t("კონფიგურაციის შენახვა")}</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              disabled={testingScope !== null}
              onClick={() => void runProbe("all")}
              className="min-h-11 rounded-xl"
            >
              {testingScope === "all" && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{t("კავშირის შემოწმება")}</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              disabled={testingScope !== null}
              onClick={() => void runProbe("generation")}
              className="min-h-11 rounded-xl"
            >
              {testingScope === "generation" && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{t("გენერაციის მოდელის შემოწმება")}</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              disabled={testingScope !== null}
              onClick={() => void runProbe("transcription")}
              className="min-h-11 rounded-xl"
            >
              {testingScope === "transcription" && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{t("ტრანსკრიფციის მოდელის შემოწმება")}</span>
            </Button>
          </div>

          {/* Diagnostic Breakdown */}
          {(effectiveStatus || effectiveAuthProbe || effectiveGenProbe || effectiveFallbackProbe || effectiveTransProbe) && (
            <div className="space-y-3 rounded-2xl border border-border bg-background/60 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t("კავშირის დიაგნოსტიკა")}
                </span>
                {effectiveTestedAt && (
                  <span className="text-xs text-muted-foreground">{formatTs(effectiveTestedAt)}</span>
                )}
              </div>

              {effectiveMessage && (
                <p className="text-sm text-foreground">{effectiveMessage}</p>
              )}

              <div
                className={cn(
                  "grid gap-3 sm:grid-cols-2",
                  effectiveFallbackProbe ? "lg:grid-cols-4" : "lg:grid-cols-3",
                )}
              >
                {effectiveAuthProbe && (
                  <div className="rounded-xl border border-border bg-card p-3 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-muted-foreground">{t("API გასაღების ავტორიზაცია")}</span>
                      <StatusBadge
                        status={effectiveAuthProbe.status}
                        label={t(STATUS_LABEL[effectiveAuthProbe.status])}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">{effectiveAuthProbe.message}</p>
                    <p className="text-[11px] text-subtle">{formatTs(effectiveAuthProbe.testedAt)}</p>
                  </div>
                )}

                {effectiveGenProbe && (
                  <div className="rounded-xl border border-border bg-card p-3 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-muted-foreground">{t("ძირითადი გენერაციის მოდელი (Primary)")}</span>
                      <StatusBadge
                        status={effectiveGenProbe.status}
                        label={t(STATUS_LABEL[effectiveGenProbe.status])}
                      />
                    </div>
                    <p dir="ltr" className="text-xs font-mono text-foreground">{effectiveGenProbe.model}</p>
                    <p className="text-xs text-muted-foreground">{effectiveGenProbe.message}</p>
                    <p className="text-[11px] text-subtle">{formatTs(effectiveGenProbe.testedAt)}</p>
                  </div>
                )}

                {effectiveFallbackProbe && (
                  <div className="rounded-xl border border-border bg-card p-3 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-muted-foreground">{t("სათადარიგო გენერაციის მოდელი (Fallback)")}</span>
                      <StatusBadge
                        status={effectiveFallbackProbe.status}
                        label={t(STATUS_LABEL[effectiveFallbackProbe.status])}
                      />
                    </div>
                    <p dir="ltr" className="text-xs font-mono text-foreground">{effectiveFallbackProbe.model}</p>
                    <p className="text-xs text-muted-foreground">{effectiveFallbackProbe.message}</p>
                    <p className="text-[11px] text-subtle">{formatTs(effectiveFallbackProbe.testedAt)}</p>
                  </div>
                )}

                {effectiveTransProbe && (
                  <div className="rounded-xl border border-border bg-card p-3 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-muted-foreground">{t("ტრანსკრიფციის მოდელი")}</span>
                      <StatusBadge
                        status={effectiveTransProbe.status}
                        label={t(STATUS_LABEL[effectiveTransProbe.status])}
                      />
                    </div>
                    <p dir="ltr" className="text-xs font-mono text-foreground">{effectiveTransProbe.model}</p>
                    <p className="text-xs text-muted-foreground">{effectiveTransProbe.message}</p>
                    <p className="text-[11px] text-subtle">{formatTs(effectiveTransProbe.testedAt)}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      ) : null}

      {/* Confirm Replace Key */}
      <AlertDialog open={confirmReplaceOpen} onOpenChange={setConfirmReplaceOpen}>
        <AlertDialogContent className="rounded-3xl">
          <AlertDialogHeader>
            <AlertDialogTitle>{t("API გასაღების ჩანაცვლება?")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("ახალი გასაღები დაუყოვნებლივ ჩაანაცვლებს არსებულ შენახულ გასაღებს ყველა AI სერვისისთვის.")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">{t("გაუქმება")}</AlertDialogCancel>
            <AlertDialogAction
              className="rounded-xl bg-gold text-primary-foreground"
              onClick={() => {
                setConfirmReplaceOpen(false);
                void performSave();
              }}
            >
              {t("დადასტურება")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Confirm Clear Key */}
      <AlertDialog open={confirmClearOpen} onOpenChange={setConfirmClearOpen}>
        <AlertDialogContent className="rounded-3xl">
          <AlertDialogHeader>
            <AlertDialogTitle>{t("შენახული API გასაღების წაშლა?")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("დაშიფრული API გასაღები წაიშლება სერვერიდან. თუ გარემოს ცვლადი დაყენებული არ არის, AI ფუნქციები შეჩერდება.")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">{t("გაუქმება")}</AlertDialogCancel>
            <AlertDialogAction
              className="rounded-xl bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => void performClearKey()}
            >
              {t("გასაღების წაშლა")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
