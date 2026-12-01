const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

navLinks?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));

const releaseBase = "https://github.com/InFiniteRRR/Nexora-Launcher/releases/download/Minecraft_Launcher";
const platformAssets = {
  windows: {
    label: "تحميل لـ Windows",
    file: "Nexora-Launcher.1.1.0.beta.exe"
  },
  mac: {
    label: "تحميل لـ macOS",
    file: "nexora-macos-latest.zip"
  },
  linux: {
    label: "تحميل لـ Linux",
    file: "nexora-ubuntu-latest.zip"
  }
};

const platform = /Mac|iPhone|iPad|iPod/.test(navigator.platform)
  ? "mac"
  : /Linux|X11/.test(navigator.platform)
    ? "linux"
    : "windows";

const detectedAsset = platformAssets[platform];
document.querySelectorAll(".platform-download").forEach(link => {
  link.href = `${releaseBase}/${detectedAsset.file}`;
  link.setAttribute("download", detectedAsset.file);
  const label = link.querySelector(".download-label");
  if (label) label.textContent = detectedAsset.label;
});

document.querySelectorAll(".download-select").forEach(select => {
  const button = select.querySelector(".download-menu-button");
  const menu = select.querySelector(".download-menu");
  button?.addEventListener("click", event => {
    event.stopPropagation();
    const open = menu.hidden;
    document.querySelectorAll(".download-menu").forEach(item => { item.hidden = true; });
    document.querySelectorAll(".download-menu-button").forEach(item => item.setAttribute("aria-expanded", "false"));
    if (open) {
      menu.hidden = false;
      button.setAttribute("aria-expanded", "true");
    }
  });
});

document.addEventListener("click", () => {
  document.querySelectorAll(".download-menu").forEach(menu => { menu.hidden = true; });
  document.querySelectorAll(".download-menu-button").forEach(button => button.setAttribute("aria-expanded", "false"));
});

const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
    observer.observe(element);
  });
} else {
  reveals.forEach(element => element.classList.add("visible"));
}

document.querySelectorAll(".mod-filter button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".mod-filter button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
  });
});

document.querySelector(".launch-button")?.addEventListener("click", () => {
  const toast = document.querySelector(".toast");
  if (!toast) return;
  toast.querySelector("strong").textContent = "الوضع التجريبي";
  toast.querySelector("span").textContent = "تم تجهيز عالم Nexora الرئيسي.";
  toast.hidden = false;
  window.setTimeout(() => { toast.hidden = true; }, 4500);
});
