(() => {
  const USER_KEY = "washmyride_user";

  function safeParse(json) {
    try {
      return JSON.parse(json);
    } catch {
      return null;
    }
  }

  function getUser() {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    return safeParse(raw) || null;
  }

  function addLogoutUI(navLinksEl, user) {
    if (!navLinksEl) return;

    const loginLink = navLinksEl.querySelector('a[href$="login.html"]');
    const registerLink = navLinksEl.querySelector('a[href$="register.html"]');
    if (loginLink) loginLink.style.display = "none";
    if (registerLink) registerLink.style.display = "none";

    if (navLinksEl.querySelector('[data-wmr="logout"]')) return;

    const name = (user && (user.name || user.fullName)) ? String(user.name || user.fullName) : "";
    if (name) {
      const hello = document.createElement("span");
      hello.setAttribute("data-wmr", "hello");
      hello.className = "nav__link";
      hello.style.cursor = "default";
      hello.style.opacity = "0.9";
      hello.textContent = `Hi, ${name.split(" ")[0]}`;
      navLinksEl.insertBefore(hello, navLinksEl.lastElementChild || null);
    }

    const logoutBtn = document.createElement("button");
    logoutBtn.type = "button";
    logoutBtn.setAttribute("data-wmr", "logout");
    logoutBtn.className = "nav__link";
    logoutBtn.style.background = "transparent";
    logoutBtn.style.border = "0";
    logoutBtn.style.padding = "";
    logoutBtn.textContent = "Logout";

    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem(USER_KEY);
      window.location.href = "login.html";
    });

    navLinksEl.insertBefore(logoutBtn, navLinksEl.lastElementChild || null);
  }

  function init() {
    const user = getUser();
    if (!user) return;

    const navLinks = document.querySelector(".nav__links");
    addLogoutUI(navLinks, user);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
