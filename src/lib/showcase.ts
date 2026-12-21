const stage = document.querySelector<HTMLElement>('#projects')!;
const race = stage.querySelector<HTMLElement>('[data-race]')!;
const road = race.querySelector<SVGPathElement>('.track path')!;
const roadLength = road.getTotalLength();
const car = race.querySelector('[data-car]')!;
const cursor = race.querySelector('[data-cursor]')!;
const play = race.querySelector('button')!;
const slider = race.querySelector('input')!;
const reading = stage.querySelector<HTMLElement>('.reading')!;
const output = reading.querySelector('output')!;
const samples: [number, number, number, number][] = JSON.parse(race.dataset.samples!);
const es = document.documentElement.lang.startsWith('es');
const distanceFormat = new Intl.NumberFormat(es ? 'es' : 'en', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const lap = Number(race.dataset.length);
const finish = Number(slider.max);
let frame = 0;

function showDistance(metres: number, recorded?: (typeof samples)[number]) {
  slider.valueAsNumber = metres;
  const position = slider.valueAsNumber;
  const point = road.getPointAtLength((roadLength * position) / lap);
  car.setAttribute('cx', String(point.x));
  car.setAttribute('cy', String(point.y));
  // Several readings share the last metre while the car comes to a stop.
  const [, speed, reference] = recorded ?? (position === finish
    ? samples.at(-1)!
    : samples.find(([distance]) => distance >= position)!);
  cursor.setAttribute('transform', `translate(${56 + (position / finish) * 776} 0)`);
  cursor.querySelector('circle')!.setAttribute('cy', String(262 - speed * 0.74));
  slider.style.setProperty('--progress', (position / finish) * 100 + '%');
  const label = `${distanceFormat.format(position / 1000)} km · ${speed} km/h · Ref. ${Math.round(reference)} km/h`;
  slider.setAttribute('aria-valuetext', label);
  output.value = label;
}

function pause() {
  cancelAnimationFrame(frame);
  frame = 0;
  play.textContent = '▶';
  play.setAttribute('aria-label', play.dataset.play!);
}

play.addEventListener('click', () => {
  if (frame) return pause();
  const from =
    slider.valueAsNumber === finish || slider.valueAsNumber === Math.round(Number(race.dataset.alert))
      ? 0
      : slider.valueAsNumber;
  // Compress race time while keeping speed changes tied to the recorded timestamps.
  const offset = samples.find(([distance]) => distance >= from)?.[3] ?? 0;
  const start = performance.now();
  play.textContent = 'Ⅱ';
  play.setAttribute('aria-label', play.dataset.pause!);
  function tick(time: number) {
    const elapsed = offset + (time - start) * 6;
    const sample = samples.find(point => point[3] >= elapsed) ?? samples.at(-1)!;
    showDistance(sample[0], sample);
    if (sample === samples.at(-1)) pause();
    else frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
});
slider.addEventListener('input', () => {
  pause();
  showDistance(slider.valueAsNumber);
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause();
});
showDistance(slider.valueAsNumber);

const panorama = stage.querySelector<HTMLElement>('.pan')!;
const photo = panorama.querySelector('img')!;
let centered = false;
function centerMap() {
  if (centered || !panorama.clientWidth || !photo.naturalWidth) return;
  panorama.scrollLeft = (photo.width - panorama.clientWidth) / 2;
  panorama.scrollTop = (photo.height - panorama.clientHeight) / 2;
  centered = true;
}
photo.addEventListener('load', centerMap);
panorama.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'touch') return;
  panorama.setPointerCapture(event.pointerId);
});
panorama.addEventListener('pointermove', (event) => {
  if (panorama.hasPointerCapture(event.pointerId) && event.pointerType !== 'touch') {
    panorama.scrollBy(-event.movementX, -event.movementY);
  }
});
const compare = stage.querySelector<HTMLInputElement>('.compare input')!;
compare.addEventListener('input', () => {
  compare.parentElement!.style.setProperty('--split', compare.value + '%');
});

const choices = stage.querySelectorAll<HTMLButtonElement>('.choices button');
choices.forEach((button) =>
  button.addEventListener('click', () => {
    pause();
    for (const choice of choices) {
      const panel = document.getElementById(choice.getAttribute('aria-controls')!)!;
      panel.hidden = choice !== button;
      choice.setAttribute('aria-pressed', String(choice === button));
    }
    reading.hidden = race.closest('article')!.hidden;
    centerMap();
    if (stage.getBoundingClientRect().top < 0) stage.scrollIntoView({ block: 'start' });
  }),
);
