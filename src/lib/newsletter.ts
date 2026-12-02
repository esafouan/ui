export interface SubscribeResult {
  ok: boolean;
  message: string;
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
        statusEl.classList.remove("text-[#365C4B]", "text-red-700");
      }

      try {
        const result = await submitNewsletterForm(form);
        if (statusEl) {
          statusEl.textContent = result.message;
          statusEl.classList.remove("hidden", "text-[#365C4B]", "text-red-700");
          statusEl.classList.add(result.ok ? "text-[#365C4B]" : "text-red-700");
        }
        if (result.ok) {
          form.reset();
        }
      } catch {
        if (statusEl) {
          statusEl.textContent = "Connection error. Please try again in a moment.";
          statusEl.classList.remove("hidden", "text-[#365C4B]");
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
