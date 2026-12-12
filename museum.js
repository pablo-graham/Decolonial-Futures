const element = (tag, className, text) => {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
};

const dialog = document.querySelector("#exhibit-dialog");
const closeButton = dialog.querySelector(".close");
const detailPhoto = document.querySelector("#exhibit-photo");
const detailCaption = document.querySelector("#exhibit-caption");
let exhibitButton = null;

function sourceList(sources) {
  const list = element("ul", "source-list");
  for (const [label, url] of sources) {
    const item = element("li", "");
    if (url) {
      const link = element("a", "", label);
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener";
      item.append(link);
    } else {
      item.textContent = label;
    }
    list.append(item);
  }
  return list;
}

function showExhibit(exhibit, button) {
  exhibitButton = button;
  for (const field of ["kind", "title", "date", "story", "reading"]) {
    document.getElementById("exhibit-" + field).textContent = exhibit[field];
  }
  detailPhoto.alt = exhibit.image.alt;
  detailPhoto.src = "assets/" + exhibit.image.file;
  detailCaption.textContent = exhibit.image.caption;
  dialog.showModal();
}

closeButton.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
dialog.addEventListener("close", () => {
  if (exhibitButton && !exhibitButton.closest("[hidden]")) exhibitButton.focus({preventScroll: true});
  exhibitButton = null;
});

const roomContainer = document.querySelector("#rooms");

function makeExhibit(exhibit) {
  const item = element("button", "exhibit");
  item.type = "button";
  item.setAttribute("aria-haspopup", "dialog");
  const panel = element("span", "display");
  panel.setAttribute("aria-hidden", "true");
  const photo = element("img", "exhibit-photo");
  photo.alt = "";
  photo.loading = "lazy";
  photo.src = "assets/" + exhibit.image.file;
  panel.append(photo);
  const plaque = element("span", "plaque");
  const description = element("span", "plaque-description");
  description.append(element("span", "plaque-kind", exhibit.kind), element("span", "plaque-title", exhibit.title));
  const arrow = element("span", "exhibit-arrow", "↗");
  arrow.setAttribute("aria-hidden", "true");
  plaque.append(description, arrow);
  item.append(panel, plaque);
  item.addEventListener("click", () => showExhibit(exhibit, item));
  return item;
}

museumRooms.forEach((room, index) => {
  const slide = element("section", "slide gallery " + room.theme);
  slide.id = room.id;
  slide.hidden = true;
  const heading = element("h2", "", room.title);
  heading.id = room.id + "-title";
  heading.tabIndex = -1;
  slide.setAttribute("aria-labelledby", heading.id);
  const header = element("header", "gallery-heading");
  header.append(element("p", "kicker", "ROOM " + (index + 1)), heading, element("p", "gallery-intro", room.introduction));
  const wall = element("div", "gallery-wall");
  wall.append(...room.exhibits.map(makeExhibit));
  slide.append(header, wall);
  roomContainer.append(slide);
});

const sources = document.querySelector("#sources");
const interviewCredits = element("details", "accordion");
interviewCredits.append(element("summary", "", "González Flores’s audio and transcript"), sourceList(entranceSources));
sources.append(interviewCredits);
for (const room of museumRooms) {
  const details = element("details", "accordion");
  details.append(element("summary", "", room.title));
  for (const exhibit of room.exhibits) {
    details.append(element("h4", "", exhibit.title), sourceList(exhibit.sources));
  }
  sources.append(details);
}

const stops = Array.from(document.querySelectorAll("#stops a"));
const slides = stops.map(link => document.getElementById(link.hash.slice(1)));
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
const toggle = document.querySelector("#sound-toggle");
const soundLabel = document.querySelector("#sound-label");
const player = document.querySelector("#entrance-audio");
const playButton = document.querySelector("#play-button");
const playSymbol = document.querySelector("#play-symbol");
const mediaStatus = document.querySelector("#media-status");
const localAudio = document.querySelector("#local-audio");
const audioFile = document.querySelector("#audio-file");
let localAudioUrl = "";
let locationIndex = 0;
let playRequest = 0;

function syncSound() {
  const playing = !player.paused;
  toggle.setAttribute("aria-pressed", String(playing));
  soundLabel.textContent = playing ? "Sound on" : "Sound off";
  playSymbol.textContent = playing ? "Ⅱ" : "▶";
  playButton.setAttribute("aria-label", (playing ? "Pause" : "Play") + " Agustín González Flores’s interview");
}

function stopSound() {
  playRequest += 1;
  player.pause();
  syncSound();
}

async function toggleSound() {
  if (!player.paused) {
    stopSound();
    return;
  }
  const request = ++playRequest;
  mediaStatus.hidden = true;
  try {
    player.volume = 0.42;
    await player.play();
  } catch (error) {
    if (request !== playRequest) return;
    mediaStatus.textContent = "Listen at UTEP, or select the recording from your device to play it here.";
    localAudio.hidden = false;
    mediaStatus.hidden = false;
  }
  syncSound();
}

toggle.addEventListener("click", toggleSound);
playButton.addEventListener("click", toggleSound);
player.addEventListener("play", syncSound);
player.addEventListener("pause", syncSound);
audioFile.addEventListener("change", () => {
  const [file] = audioFile.files;
  if (!file) return;
  stopSound();
  if (localAudioUrl) URL.revokeObjectURL(localAudioUrl);
  localAudioUrl = URL.createObjectURL(file);
  player.src = localAudioUrl;
  toggleSound();
});

function currentFromHash() {
  const index = stops.findIndex(link => link.hash === window.location.hash);
  return Math.max(index, 0);
}

function showLocation(index, moveFocus) {
  if (dialog.open) dialog.close();
  locationIndex = index;
  slides.forEach((slide, slideIndex) => {
    slide.hidden = slideIndex !== index;
    if (slideIndex === index) stops[slideIndex].setAttribute("aria-current", "location");
    else stops[slideIndex].removeAttribute("aria-current");
  });
  previous.disabled = index === 0;
  next.disabled = index === slides.length - 1;
  if (moveFocus) {
    window.scrollTo(0, 0);
    slides[index].querySelector("h1, h2").focus({preventScroll: true});
  }
}

function goTo(index) {
  if (index < 0 || index >= slides.length || index === locationIndex) return;
  window.location.hash = stops[index].hash;
}

document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  slides[locationIndex].querySelector("h1, h2").focus();
});
previous.addEventListener("click", () => goTo(locationIndex - 1));
next.addEventListener("click", () => goTo(locationIndex + 1));
window.addEventListener("hashchange", () => {
  const index = currentFromHash();
  if (index !== locationIndex) showLocation(index, true);
});
document.addEventListener("keydown", event => {
  if (dialog.open || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  if (event.target.closest?.("input, textarea, select, [contenteditable]")) return;
  event.preventDefault();
  goTo(locationIndex + (event.key === "ArrowRight" ? 1 : -1));
});

showLocation(currentFromHash(), false);
