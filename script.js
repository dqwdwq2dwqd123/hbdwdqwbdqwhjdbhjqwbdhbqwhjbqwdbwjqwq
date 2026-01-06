document.addEventListener("DOMContentLoaded", () => {
  const items = Array.from(document.querySelectorAll(".saas-acc-item"));

  function setExpanded(item, expanded) {
    item.setAttribute("aria-expanded", expanded ? "true" : "false");

    const content = item.querySelector(".saas-acc-content");
    if (!content) return;

    content.style.maxHeight = expanded ? content.scrollHeight + "px" : "0px";
  }

  function collapseOthers(exceptItem) {
    items.forEach((it) => {
      if (it !== exceptItem) setExpanded(it, false);
    });
  }

  // start collapsed + bind click
  items.forEach((item) => {
    const btn = item.querySelector(".saas-acc-btn");
    const content = item.querySelector(".saas-acc-content");

    setExpanded(item, false);

    btn.addEventListener("click", () => {
      const isOpen = item.getAttribute("aria-expanded") === "true";
      if (!isOpen) collapseOthers(item); // single-open behaviour
      setExpanded(item, !isOpen);
    });

    window.addEventListener("resize", () => {
      if (item.getAttribute("aria-expanded") === "true") {
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });
});
