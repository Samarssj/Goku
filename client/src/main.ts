/*
 * CELESTIAL BATTLE ARENA — Dual combatant behaviour contract
 * A framework-free Goku/Vegeta roster with a staged right-side opponent preview and a tactile 3D character cylinder.
 * Preserve the ink-dark observatory HUD, central active fighter, and transformation-owned colour system.
 */

import './style.css';

type CharacterId = 'goku' | 'vegeta';
type FormId = 'base' | 'ssj1' | 'ssj2' | 'ssj3' | 'ssj4' | 'god' | 'blue' | 'kaioken' | 'ultra' | 'evolved' | 'ultraego';
type EffectId = 'calm' | 'gold' | 'electric' | 'wind' | 'primal' | 'embers' | 'waves' | 'kaioken' | 'ultra' | 'evolved' | 'ego';

interface SaiyanForm {
  id: FormId;
  name: string;
  detail: string;
  power: number;
  hairNote: string;
  art: string;
  effect: EffectId;
  meter: number;
}

interface SaiyanCharacter {
  id: CharacterId;
  name: string;
  previewArt: string;
  forms: SaiyanForm[];
}

const storage = {
  gokuSsj4: '/assets/goku-ssj4-alpha.png',
  vegetaBase: '/assets/vegeta-base-alpha.png',
  vegetaSsj: '/assets/vegeta-ssj-alpha.png',
  vegetaSsj2: '/assets/vegeta-ssj2-alpha.png',
  vegetaSsj3: '/assets/vegeta-ssj3-alpha.png',
  vegetaSsj4: '/assets/vegeta-ssj4-alpha.png',
  vegetaGod: '/assets/vegeta-god-alpha.png',
  vegetaBlue: '/assets/vegeta-blue-alpha.png',
  vegetaEvolved: '/assets/vegeta-blue-evolved-alpha.png',
  vegetaEgo: '/assets/vegeta-ultra-ego-alpha.png',
} as const;

const characters: Record<CharacterId, SaiyanCharacter> = {
  goku: {
    id: 'goku',
    name: 'Goku',
    previewArt: storage.vegetaBase,
    forms: [
      { id: 'base', name: 'Base Goku', detail: 'Calm core / disciplined breath', power: 9_000, hairNote: 'Black hair · no aura', art: '/assets/goku-base-keyart.png', effect: 'calm', meter: 1 },
      { id: 'ssj1', name: 'Super Saiyan', detail: 'Solar ignition / aura active', power: 450_000, hairNote: 'Golden hair · yellow aura', art: '/assets/goku-ssj1-clean-alpha.png', effect: 'gold', meter: 3 },
      { id: 'ssj2', name: 'Super Saiyan 2', detail: 'Voltage breach / lightning active', power: 900_000, hairNote: 'Brighter gold · electric sparks', art: '/assets/goku-ssj2-clean-alpha.png', effect: 'electric', meter: 4 },
      { id: 'ssj3', name: 'Super Saiyan 3', detail: 'Limit release / wind shear detected', power: 3_600_000, hairNote: 'Long golden hair · brow ridge', art: '/assets/goku-ssj3-grabcut-alpha.png', effect: 'wind', meter: 5 },
      { id: 'ssj4', name: 'Super Saiyan 4', detail: 'Primal resonance / tail signature', power: 12_000_000, hairNote: 'Wild black hair · crimson fur · tail', art: storage.gokuSsj4, effect: 'primal', meter: 6 },
      { id: 'god', name: 'Super Saiyan God', detail: 'Divine resonance / ember drift', power: 25_000_000, hairNote: 'Crimson hair · calm red aura', art: '/assets/goku-god-accurate-alpha.png', effect: 'embers', meter: 7 },
      { id: 'blue', name: 'Super Saiyan Blue', detail: 'God ki stabilized / energy wave field', power: 120_000_000, hairNote: 'Cyan hair · electric blue aura', art: '/assets/goku-blue-clean-alpha.png', effect: 'waves', meter: 8 },
      { id: 'kaioken', name: 'SS Blue Kaioken', detail: 'Overdrive active / heartbeat distortion', power: 500_000_000, hairNote: 'Cyan hair · crimson Kaioken overlay', art: '/assets/goku-blue-clean-alpha.png', effect: 'kaioken', meter: 10 },
      { id: 'ultra', name: 'Ultra Instinct', detail: 'Autonomous response / divine calm', power: 1_000_000_000, hairNote: 'Silver hair · silver, blue and violet aura', art: '/assets/goku-ultra-instinct-clean-alpha.png', effect: 'ultra', meter: 12 },
    ],
  },
  vegeta: {
    id: 'vegeta',
    name: 'Vegeta',
    previewArt: '/assets/goku-base-keyart.png',
    forms: [
      { id: 'base', name: 'Base Vegeta', detail: 'Royal core / battle focus', power: 12_500, hairNote: 'Black widow’s peak · armored battle suit', art: storage.vegetaBase, effect: 'calm', meter: 1 },
      { id: 'ssj1', name: 'Super Saiyan', detail: 'Royal ignition / gold ki active', power: 625_000, hairNote: 'Upright golden hair · amber aura', art: storage.vegetaSsj, effect: 'gold', meter: 3 },
      { id: 'ssj2', name: 'Super Saiyan 2', detail: 'Pride voltage / lightning active', power: 1_250_000, hairNote: 'Sharper gold spikes · blue lightning', art: storage.vegetaSsj2, effect: 'electric', meter: 4 },
      { id: 'ssj3', name: 'Super Saiyan 3', detail: 'Limit breach / long gold mane', power: 5_000_000, hairNote: 'Long gold hair · pronounced brow ridge', art: storage.vegetaSsj3, effect: 'wind', meter: 5 },
      { id: 'ssj4', name: 'Super Saiyan 4', detail: 'Primal royalty / tail signature', power: 18_000_000, hairNote: 'Crimson fur · long dark hair · tail', art: storage.vegetaSsj4, effect: 'primal', meter: 6 },
      { id: 'god', name: 'Super Saiyan God', detail: 'God ki focus / red ember field', power: 65_000_000, hairNote: 'Lean crimson hair · divine red ki', art: storage.vegetaGod, effect: 'embers', meter: 7 },
      { id: 'blue', name: 'Super Saiyan Blue', detail: 'God ki perfected / azure field', power: 260_000_000, hairNote: 'Cyan hair · blue flame aura', art: storage.vegetaBlue, effect: 'waves', meter: 8 },
      { id: 'evolved', name: 'SS Blue Evolved', detail: 'Limits shattered / royal blue surge', power: 750_000_000, hairNote: 'Royal blue hair · denser star-glint aura', art: storage.vegetaEvolved, effect: 'evolved', meter: 10 },
      { id: 'ultraego', name: 'Ultra Ego', detail: 'Destroyer focus / purple overdrive', power: 1_600_000_000, hairNote: 'Tyrian purple hair · magenta eyes · destroyer aura', art: storage.vegetaEgo, effect: 'ego', meter: 12 },
    ],
  },
};

const template = document.querySelector<HTMLTemplateElement>('#game-template');

const TRANSFORMATION_PRELUDE_MS = 140;
const TRANSFORMATION_SETTLE_MS = 520;
const TRANSFORMATION_FLASH_MS = 760;

if (!template) throw new Error('Game template is unavailable.');
document.body.append(template.content.cloneNode(true));

/** Builds non-blocking ambient and transformation particles. */
class ParticleField {
  private readonly ambientLayer: HTMLDivElement;
  private readonly burstLayer: HTMLDivElement;
  private readonly compactMode = window.matchMedia('(max-width: 760px), (max-height: 700px)').matches;

  constructor(ambientLayer: HTMLDivElement, burstLayer: HTMLDivElement) {
    this.ambientLayer = ambientLayer;
    this.burstLayer = burstLayer;
    this.seedAmbientParticles();
  }

  private seedAmbientParticles(): void {
    const fragment = document.createDocumentFragment();
    const count = this.compactMode ? 66 : 92;
    for (let index = 0; index < count; index += 1) {
      const particle = document.createElement('span');
      const size = Math.random() * 2.2 + 0.6;
      particle.className = 'ambient-particle';
      particle.style.cssText = [
        `left:${Math.random() * 100}%`, `top:${Math.random() * 100}%`, `width:${size}px`, `height:${size}px`,
        `--opacity:${(Math.random() * 0.7 + 0.15).toFixed(2)}`, `--duration:${(Math.random() * 9 + 8).toFixed(2)}s`,
        `--delay:-${(Math.random() * 16).toFixed(2)}s`,
      ].join(';');
      fragment.append(particle);
    }
    this.ambientLayer.append(fragment);
  }

  burst(form: SaiyanForm): void {
    this.burstLayer.replaceChildren();
    const fragment = document.createDocumentFragment();
    const intensity = form.effect === 'ultra' || form.effect === 'ego' ? 54 : form.effect === 'kaioken' || form.effect === 'evolved' ? 50 : form.effect === 'primal' ? 44 : 36;
    const count = this.compactMode ? Math.ceil(intensity * 0.72) : intensity;
    for (let index = 0; index < count; index += 1) {
      const particle = document.createElement('span');
      const angle = Math.random() * Math.PI * 2;
      const radius = 90 + Math.random() * (form.effect === 'kaioken' || form.effect === 'ego' ? 310 : 230);
      particle.className = 'burst-particle';
      particle.style.setProperty('--x', `${Math.cos(angle) * radius}px`);
      particle.style.setProperty('--y', `${Math.sin(angle) * radius}px`);
      particle.style.setProperty('--size', `${Math.random() * 4 + 1}px`);
      particle.style.setProperty('--duration', `${Math.random() * 520 + 680}ms`);
      fragment.append(particle);
    }
    this.burstLayer.append(fragment);
  }
}

/** Owns character selection, transformation pacing, counters, and effect rendering. */
class TransformationGame {
  private readonly game: HTMLDivElement;
  private readonly transformButton: HTMLButtonElement;
  private readonly characterButton: HTMLButtonElement;
  private readonly characterButtonLabel: HTMLSpanElement;
  private readonly systemStatus: HTMLSpanElement;
  private readonly formName: HTMLHeadingElement;
  private readonly formDetail: HTMLParagraphElement;
  private readonly fighterArt: HTMLImageElement;
  private readonly fighterCycler: HTMLDivElement;
  private readonly previewArt: HTMLImageElement;
  private readonly previewName: HTMLElement;
  private readonly power: HTMLSpanElement;
  private readonly powerLabel: HTMLParagraphElement;
  private readonly formList: HTMLOListElement;
  private readonly meterBars: NodeListOf<HTMLElement>;
  private readonly effectLayer: HTMLDivElement;
  private readonly particles: ParticleField;
  private activeCharacterId: CharacterId = 'goku';
  private currentIndex = 0;
  private isTransforming = false;
  private powerAnimation?: number;
  private flashTimer?: number;
  private readonly compactMode = window.matchMedia('(max-width: 760px), (max-height: 700px)').matches;

  constructor() {
    this.game = this.mustQuery<HTMLDivElement>('#game');
    this.transformButton = this.mustQuery<HTMLButtonElement>('#transform-button');
    this.characterButton = this.mustQuery<HTMLButtonElement>('#character-select');
    this.characterButtonLabel = this.mustQuery<HTMLSpanElement>('#character-select-label');
    this.systemStatus = this.mustQuery<HTMLSpanElement>('#system-status');
    this.formName = this.mustQuery<HTMLHeadingElement>('#form-name');
    this.formDetail = this.mustQuery<HTMLParagraphElement>('#form-detail');
    this.fighterArt = this.mustQuery<HTMLImageElement>('#fighter-art');
    this.fighterCycler = this.mustQuery<HTMLDivElement>('#fighter-cycler');
    this.previewArt = this.mustQuery<HTMLImageElement>('#preview-art');
    this.previewName = this.mustQuery<HTMLElement>('#preview-name');
    this.power = this.mustQuery<HTMLSpanElement>('#power-value');
    this.powerLabel = this.mustQuery<HTMLParagraphElement>('#power-profile');
    this.formList = this.mustQuery<HTMLOListElement>('#form-list');
    this.meterBars = document.querySelectorAll<HTMLElement>('.meter i');
    this.effectLayer = this.mustQuery<HTMLDivElement>('#character-effects');
    this.particles = new ParticleField(this.mustQuery<HTMLDivElement>('#ambient-particles'), this.mustQuery<HTMLDivElement>('#burst-particles'));

    const params = new URLSearchParams(window.location.search);
    const requestedCharacter = params.get('fighter') as CharacterId | null;
    if (requestedCharacter && requestedCharacter in characters) this.activeCharacterId = requestedCharacter;
    const requestedForm = params.get('form') as FormId | null;
    const requestedIndex = this.activeCharacter.forms.findIndex((form) => form.id === requestedForm);
    if (requestedIndex >= 0) this.currentIndex = requestedIndex;

    this.populateFormRail();
    this.renderCharacter(false);
    this.transformButton.addEventListener('click', () => this.transform());
    this.characterButton.addEventListener('click', () => this.switchCharacter());
    document.addEventListener('keydown', (event) => {
      if (event.code === 'Space' && !event.repeat) {
        event.preventDefault();
        this.transform();
      }
      if (event.key.toLowerCase() === 'c' && !event.repeat) this.switchCharacter();
    });
  }

  private get activeCharacter(): SaiyanCharacter { return characters[this.activeCharacterId]; }
  private get activeForm(): SaiyanForm { return this.activeCharacter.forms[this.currentIndex]; }

  private mustQuery<T extends Element>(selector: string): T {
    const element = document.querySelector<T>(selector);
    if (!element) throw new Error(`Required element missing: ${selector}`);
    return element;
  }

  private populateFormRail(): void {
    this.formList.replaceChildren();
    const fragment = document.createDocumentFragment();
    this.activeCharacter.forms.forEach((form, index) => {
      const item = document.createElement('li');
      item.className = 'form-item';
      item.innerHTML = `<span class="form-index">${String(index + 1).padStart(2, '0')}</span><span class="form-caption">${form.name}</span>`;
      fragment.append(item);
    });
    this.formList.append(fragment);
  }

  private async transform(): Promise<void> {
    if (this.isTransforming) return;
    this.isTransforming = true;
    this.transformButton.disabled = true;
    this.transformButton.classList.add('is-charging');
    this.transformButton.querySelector('.button-main')!.textContent = 'CHARGING FIELD';
    await this.wait(TRANSFORMATION_PRELUDE_MS);
    this.currentIndex = (this.currentIndex + 1) % this.activeCharacter.forms.length;
    this.renderForm(this.activeForm, true);
    await this.wait(TRANSFORMATION_SETTLE_MS);
    this.transformButton.classList.remove('is-charging');
    this.transformButton.querySelector('.button-main')!.textContent = 'INITIATE NEXT FORM';
    this.transformButton.disabled = false;
    this.isTransforming = false;
  }

  private async switchCharacter(): Promise<void> {
    if (this.isTransforming) return;
    this.isTransforming = true;
    this.characterButton.disabled = true;
    const nextCharacterId: CharacterId = this.activeCharacterId === 'goku' ? 'vegeta' : 'goku';
    this.game.classList.add('is-character-switching');
    this.fighterCycler.classList.add('is-cylindering');
    await this.wait(340);
    this.activeCharacterId = nextCharacterId;
    this.currentIndex = 0;
    this.populateFormRail();
    this.renderCharacter(false);
    this.game.classList.add('is-character-arriving');
    await this.wait(500);
    this.fighterCycler.classList.remove('is-cylindering');
    this.game.classList.remove('is-character-switching', 'is-character-arriving');
    this.characterButton.disabled = false;
    this.isTransforming = false;
  }

  private renderCharacter(shouldFlash: boolean): void {
    this.previewArt.src = this.activeCharacter.previewArt;
    this.previewName.textContent = this.activeCharacterId === 'goku' ? 'Vegeta' : 'Goku';
    this.characterButtonLabel.textContent = `Switch to ${this.activeCharacterId === 'goku' ? 'Vegeta' : 'Goku'}`;
    this.systemStatus.textContent = `Signal locked / ${String(this.activeCharacter.forms.length).padStart(2, '0')} states`;
    this.renderForm(this.activeForm, shouldFlash);
  }

  private renderForm(form: SaiyanForm, shouldFlash: boolean): void {
    if (this.flashTimer) window.clearTimeout(this.flashTimer);
    this.game.className = `game character-${this.activeCharacterId} form-${form.id}`;
    if (form.effect === 'kaioken') this.game.classList.add('is-kaioken');
    if (shouldFlash) {
      this.game.classList.add('is-flashing');
      if (form.effect === 'electric' || form.effect === 'wind' || form.effect === 'kaioken' || form.effect === 'ego') this.game.classList.add('is-impact');
      this.flashTimer = window.setTimeout(() => {
        this.game.classList.remove('is-flashing', 'is-impact');
        this.flashTimer = undefined;
      }, TRANSFORMATION_FLASH_MS);
    }

    this.formName.textContent = form.name;
    this.formDetail.textContent = form.detail;
    this.fighterArt.src = form.art;
    this.fighterArt.alt = `${this.activeCharacter.name} in ${form.name}`;
    this.powerLabel.textContent = form.hairNote;
    this.game.setAttribute('aria-label', `Current combatant: ${this.activeCharacter.name} in ${form.name}. Power level ${form.power.toLocaleString()}.`);
    document.querySelectorAll<HTMLLIElement>('.form-item').forEach((item, index) => item.classList.toggle('active', index === this.currentIndex));
    this.meterBars.forEach((bar, index) => bar.classList.toggle('active', index < form.meter));
    this.renderEffects(form.effect);
    this.particles.burst(form);
    this.animatePower(form.power);
  }

  private renderEffects(effect: EffectId): void {
    this.effectLayer.replaceChildren();
    const fragment = document.createDocumentFragment();
    const addEffect = (className: string, count: number): void => {
      const density = this.compactMode ? 0.58 : 0.82;
      for (let index = 0; index < Math.max(5, Math.round(count * density)); index += 1) {
        const item = document.createElement('span');
        item.className = className;
        item.style.setProperty('--x', `${Math.random() * 100}%`);
        item.style.setProperty('--y', `${Math.random() * 100}%`);
        item.style.setProperty('--angle', `${Math.random() * 150 - 75}deg`);
        item.style.setProperty('--length', `${60 + Math.random() * 110}px`);
        item.style.setProperty('--speed', `${(0.55 + Math.random() * 1.15).toFixed(2)}s`);
        item.style.setProperty('--delay', `-${(Math.random() * 1.5).toFixed(2)}s`);
        item.style.setProperty('--drift', `${Math.random() * 46 - 23}px`);
        fragment.append(item);
      }
    };
    if (effect === 'electric' || effect === 'kaioken' || effect === 'ultra' || effect === 'evolved' || effect === 'ego') addEffect('spark', effect === 'ego' ? 40 : effect === 'evolved' ? 36 : effect === 'kaioken' ? 34 : 28);
    if (effect === 'wind') addEffect('wind', 20);
    if (effect === 'embers' || effect === 'primal' || effect === 'ego') addEffect('ember', effect === 'primal' ? 34 : effect === 'ego' ? 38 : 40);
    if (effect === 'waves') addEffect('spark', 16);
    if (effect === 'gold') addEffect('ember', 24);
    if (effect === 'kaioken') addEffect('ember', 30);
    if (effect === 'ultra') addEffect('ember', 34);
    this.effectLayer.append(fragment);
  }

  private animatePower(target: number): void {
    if (this.powerAnimation) cancelAnimationFrame(this.powerAnimation);
    const duration = this.compactMode ? 440 : 540;
    const startTime = performance.now();
    this.power.textContent = '0';
    const tick = (now: number): void => {
      const progress = Math.min((now - startTime) / duration, 1);
      this.power.textContent = Math.round(target * (1 - Math.pow(1 - progress, 4))).toLocaleString('en-US');
      if (progress < 1) this.powerAnimation = requestAnimationFrame(tick);
    };
    this.powerAnimation = requestAnimationFrame(tick);
  }

  private wait(milliseconds: number): Promise<void> { return new Promise((resolve) => window.setTimeout(resolve, milliseconds)); }
}

new TransformationGame();
