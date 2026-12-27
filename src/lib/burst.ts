/** A small shower of shapes centred on an element. Does nothing for visitors who prefer less motion. */
export async function burst(target: Element) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const { left, top, width, height } = target.getBoundingClientRect();

  try {
    // Loaded on first use, so it never slows the first page view.
    const { default: mojs } = await import("@mojs/core");
    const parent = document.createElement("div");
    parent.setAttribute("aria-hidden", "true");
    parent.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden";
    document.body.append(parent);

    new mojs.Burst({
      parent,
      left: left + width / 2,
      top: top + height / 2,
      count: 10,
      radius: { 20: 110 },
      children: {
        shape: ["rect", "circle", "cross"],
        fill: ["#ffd23f", "#ff6b52", "#fbf3dc"],
        stroke: ["#ffd23f", "#ff6b52", "#fbf3dc"],
        strokeWidth: { 5: 0 },
        radius: { 9: 0 },
        angle: { 0: 180 },
        duration: 850,
        easing: "cubic.out",
      },
      onComplete: () => parent.remove(),
    }).replay();
  } catch {
    // Decoration only: if it can't load, the page carries on without it.
  }
}
