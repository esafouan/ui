export interface SubscribeResult {
  ok: boolean;
  message: string;
}

export const SUBSCRIBED_STORAGE_KEY = "wondoodle_subscribed_v1";
export const POPUP_SEEN_STORAGE_KEY = "wondoodle_free_popup_seen_v1";
export const SUBSCRIBED_EVENT = "wondoodle:subscribed";

/**
 * Returns true if the visitor has already entered their email in any form or popup.
 */
export function isUserSubscribed(): boolean {
  try {
    return (
      window.localStorage.getItem(SUBSCRIBED_STORAGE_KEY) === "true" ||
      window.localStorage.getItem(POPUP_SEEN_STORAGE_KEY) === "subscribed"
    );
  } catch {
    return false;
  }
}

/**
 * Persists global subscriber status and notifies active listeners on the page.
 */
export function markUserSubscribed(): void {
  try {
    window.localStorage.setItem(SUBSCRIBED_STORAGE_KEY, "true");
    window.localStorage.setItem(POPUP_SEEN_STORAGE_KEY, "subscribed");
  } catch {
    // Ignore storage access failures in restricted browsing modes
  }

  if (typeof document !== "undefined") {
    document.dispatchEvent(new CustomEvent(SUBSCRIBED_EVENT));
  }
}

/**
 * Submits email/name fields from a newsletter form to `/api/subscribe`.
 */
export async function submitNewsletterForm(form: HTMLFormElement): Promise<SubscribeResult> {
  const formData = new FormData(form);
  const email = String(formData.get("email") ?? formData.get("email_address") ?? "").trim();
  const firstName = String(
    formData.get("firstName") ?? formData.get("fields[first_name]") ?? "",
  ).trim();
  const website = String(formData.get("website") ?? "").trim();

  const response = await fetch("/api/subscribe/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ email, firstName, website }),
  });

  const data = (await response.json().catch(() => ({}))) as {
    ok?: boolean;
    message?: string;
    error?: string;
  };

  if (response.ok && data.ok) {
    markUserSubscribed();
    return {
      ok: true,
      message: data.message || "You're subscribed! Check your inbox for fresh printable ideas.",
    };
  }

  return {
    ok: false,
    message: data.error || "Could not subscribe right now. Please try again.",
  };
}

/**
 * Binds AJAX submission handlers to inline `[data-newsletter-form]` wrappers.
 */
export function bindInlineNewsletterForms(): void {
  const forms = document.querySelectorAll<HTMLFormElement>("form[data-newsletter-form]");

  forms.forEach((form) => {
    if (form.dataset.newsletterBound === "true") return;
    form.dataset.newsletterBound = "true";

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const wrapper = form.closest("[data-newsletter-wrapper]") ?? form.parentElement;
      const statusEl = wrapper?.querySelector<HTMLElement>("[data-newsletter-status]") ?? null;
      const submitBtn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      const originalLabel = submitBtn?.textContent?.trim() || "Subscribe Free";

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Subscribing...";
      }

      if (statusEl) {
        statusEl.textContent = "";
        statusEl.classList.add("hidden");
        statusEl.classList.remove("text-[#0D9488]", "text-red-700");
      }

      try {
        const result = await submitNewsletterForm(form);
        if (statusEl) {
          statusEl.textContent = result.message;
          statusEl.classList.remove("hidden", "text-[#0D9488]", "text-red-700");
          statusEl.classList.add(result.ok ? "text-[#0D9488]" : "text-red-700");
        }
        if (result.ok) {
          form.reset();
        }
      } catch {
        if (statusEl) {
          statusEl.textContent = "Connection error. Please try again in a moment.";
          statusEl.classList.remove("hidden", "text-[#0D9488]");
          statusEl.classList.add("text-red-700");
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }
    });
  });
}
