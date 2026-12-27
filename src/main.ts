import { downloads } from "./downloads";

// Copy the exact text that is visible, excluding the decorative prompt.
for (const button of document.querySelectorAll<HTMLButtonElement>(".copy")) {
  const feedback = button.querySelector<HTMLElement>(".feedback")!;
  let timeout: number;
  button.onclick = async () => {
    const source =
      button.closest(".command") ??
      document.querySelector('[role="tabpanel"]:not([hidden])')!;
    const text = Array.from(
      source.querySelectorAll("code"),
      (code) => code.textContent,
    ).join(" &&\n");
    try {
      await navigator.clipboard.writeText(text);
      feedback.textContent = "Copied";
      button.dataset.done = "true";
    } catch {
      feedback.textContent = "Select and copy manually";
      delete button.dataset.done;
    }
    window.clearTimeout(timeout);
    timeout = window.setTimeout(
      () => {
        feedback.textContent = "";
        delete button.dataset.done;
      },
      button.dataset.done ? 1700 : 3500,
    );
  };
}

async function showDownloads() {
  const { mac, linux, version } = await downloads();
  if (version) document.getElementById("version")!.textContent = version;
  const button = document.querySelector<HTMLButtonElement>(".downloads")!;
  const counts = document.getElementById("platform-counts")!;
  const [macCount, linuxCount] = counts.querySelectorAll("dd");
  macCount.textContent = mac.toLocaleString();
  linuxCount.textContent = linux.toLocaleString();
  button.querySelector("strong")!.textContent = (mac + linux).toLocaleString();
  if (mac + linux === 1) button.querySelector("span")!.textContent = "download";
  button.onclick = () => {
    counts.hidden = !counts.hidden;
    button.setAttribute("aria-expanded", String(!counts.hidden));
  };
  button.hidden = false;
}

// GitHub can rate-limit requests. The static release link remains usable.
showDownloads().catch(() => {});
