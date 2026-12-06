// Supply the desktop action on pages with a supplemental header.
const desktop = matchMedia("(min-width: 901px)");
let mounted;
function updateDesktopAction() {
  if (mounted) { mounted.remove(); mounted = null; }
  if (!desktop.matches) return;
  const actions = document.createElement("template");
  actions.innerHTML = "<div class=\"desktop-customer-actions\"><a href=\"https://www.instagram.com/carcraftllc/\" aria-label=\"Car Craft on Instagram\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"></rect><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><circle cx=\"17.5\" cy=\"6.5\" r=\"1\" fill=\"currentColor\" stroke=\"none\"></circle></svg></a><a href=\"https://www.facebook.com/people/Car-Craft-Auto-Body-LLC/100068978959029/\" aria-label=\"Car Craft on Facebook\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"currentColor\"><path d=\"M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8h1.9V2.4a21 21 0 0 0-2.7-.2c-2.8 0-4.7 1.7-4.7 4.8v2.5H7.2V13h3.1v9z\"></path></svg></a><a class=\"desktop-primary-action\" href=\"https://carcraftautobodytowing.com/#estimate\">Free Estimate</a></div>";
  const group = actions.content.firstElementChild;
  const primary = group.querySelector(".desktop-primary-action");
  const host = document.querySelector(".desktop-action-slot");
  if (host) {
    host.append(group);
    mounted = group;
  } else {
    const header = document.createElement("header");
    header.className = "desktop-action-bar";
    const home = document.createElement("a");
    home.href = "index.html";
    home.textContent = "Car Craft";
    header.append(home, group);
    document.body.prepend(header);
    mounted = header;
  }
}
updateDesktopAction();
desktop.addEventListener("change", updateDesktopAction);
