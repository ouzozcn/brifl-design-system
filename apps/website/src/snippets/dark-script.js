const device = matchMedia("(prefers-color-scheme: dark)");
const apply = () => document.documentElement.classList.toggle("dark", device.matches);

apply();
device.addEventListener("change", apply);
