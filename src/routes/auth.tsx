                {mode === "in" ? t("შესვლა") : t("ანგარიშის შექმნა")}
              </Button>
            </form>

            {mode === "in" &&
              (resetSent ? (
                <p role="status" className="mt-4 rounded-2xl bg-secondary p-4 text-sm">
                  {t("თუ ეს ელფოსტა რეგისტრირებულია, პაროლის დასაყენებელი ბმული გამოგზავნილია.")}
                </p>
              ) : (
                <button
                  type="button"
                  disabled={busy}
                  className="mt-3 w-full text-center text-sm text-muted-foreground underline-offset-4 hover:underline"
                  onClick={() => void forgot()}
                >
                  {t("დაგავიწყდა პაროლი?")}
                </button>
              ))}
          </>
        )}

        <button
          type="button"
          className="mt-4 w-full text-center text-sm text-muted-foreground underline-offset-4 hover:underline"
          onClick={() => {
            setMode(mode === "in" ? "up" : "in");
            setSent(false);
            setResetSent(false);
          }}
        >
          {mode === "in"
            ? t("არ გაქვს ანგარიში? დარეგისტრირდი")
            : t("უკვე გაქვს ანგარიში? შედი")}
        </button>
      </div>
    </main>
  );
}
