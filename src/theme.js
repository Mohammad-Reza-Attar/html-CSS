// src/theme.js

document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const lightModeBtn = document.getElementById("light-mode");
  const darkModeBtn = document.getElementById("dark-mode");
  const systemModeBtn = document.getElementById("system-mode");

  // تابع اعمال تم
  const applyTheme = (theme) => {
    if (theme === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  };

  // تشخیص تم سیستم
  const getSystemTheme = () => {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  // بارگذاری تم ذخیره‌شده یا تم سیستم
  const loadTheme = () => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
      applyTheme("light");
    } else if (savedTheme === "dark") {
      applyTheme("dark");
    } else {
      // اگر ذخیره نشده بود → پیروی از سیستم
      localStorage.setItem("theme", "system");
      const systemTheme = getSystemTheme();
      applyTheme(systemTheme);

      // گوش دادن به تغییرات تم سیستم
      window
        .matchMedia("(prefers-color-scheme: dark)")
        .addEventListener("change", (e) => {
          if (localStorage.getItem("theme") === "system") {
            applyTheme(e.matches ? "dark" : "light");
          }
        });
    }
  };

  // رویداد کلیک روی گزینه‌ها
  lightModeBtn.addEventListener("click", () => {
    applyTheme("light");
  });

  darkModeBtn.addEventListener("click", () => {
    applyTheme("dark");
  });

  systemModeBtn.addEventListener("click", () => {
    localStorage.setItem("theme", "system");
    const systemTheme = getSystemTheme();
    applyTheme(systemTheme);

    // دوباره گوش دادن به تغییرات سیستم (در صورت تغییر در آینده)
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", (e) => {
        if (localStorage.getItem("theme") === "system") {
          applyTheme(e.matches ? "dark" : "light");
        }
      });
  });

  // بارگذاری اولیه تم
  loadTheme();
});

// بستن پاپ‌آپ با کلیک بیرون از آن
document.addEventListener("click", (e) => {
  const popup = document.getElementById("popup");
  const toggleLink = document.querySelector('a[href="#popup"]');

  if (!popup.contains(e.target) && !toggleLink.contains(e.target)) {
    window.location.hash = ""; // حذف #popup از URL
  }
});

// بستن پاپ‌آپ بعد از انتخاب تم
[lightModeBtn, darkModeBtn, systemModeBtn].forEach((btn) => {
  btn.addEventListener("click", () => {
    window.location.hash = ""; // بسته شدن پاپ‌آپ
  });
});
