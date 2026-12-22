export async function copyText(text) {
  const parent = document.querySelector("dialog[open]") ?? document.body;
  const before = document.activeElement;
  const box = document.createElement("textarea");
  box.value = text;
  box.readOnly = true;
  box.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
  parent.append(box);
  box.focus({ preventScroll: true });
  box.setSelectionRange(0, text.length);
  let done = false;
  try {
    done = document.execCommand("copy");
  } catch {}
  box.remove();
  before?.focus?.({ preventScroll: true });
  if (done) return true;

  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
