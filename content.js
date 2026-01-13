(() => {
  const links = new Set();

  document.querySelectorAll("a[href]").forEach(a => {
    let href = a.getAttribute("href");
    if (!href) return;

    if (href.startsWith("https://l.facebook.com")) return;

    if (href.startsWith("/")) {
      href = "https://www.facebook.com" + href;
    }


    href = href.split("?")[0];

    if (
      href.includes("/posts/") ||
      href.includes("/videos/") ||
      href.includes("/watch/") ||
      href.includes("/reel/")
    ) {
      links.add(href);
    }
  });

  if (links.size === 0) {
    alert("No Facebook post links found. Scroll more and try again.");
    return;
  }


  const content = [...links].join("\n");


  const pageName =
    document.title.replace(" | Facebook", "").replace(/\s+/g, "_");
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const filename = `${pageName}_posts_${timestamp}.txt`;


  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();

  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  alert(`Downloaded ${links.size} post links`);
})();
