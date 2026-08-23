/*
 * CELESTIAL BATTLE ARENA — Behaviour contract
 * A vanilla TypeScript transformation ritual: sparse HUD, central fighter, tactile escalation.
 * No framework is used; state, effects, particles, and accessible controls live in this module.
 */

import './style.css';

type FormId = 'base' | 'ssj1' | 'ssj2' | 'ssj3' | 'god' | 'blue' | 'kaioken' | 'ultra';

interface GokuForm {
  id: FormId;
  name: string;
  detail: string;
  power: number;
  hairNote: string;
  art: string;
  effect: 'calm' | 'gold' | 'electric' | 'wind' | 'embers' | 'waves' | 'kaioken' | 'ultra';
  meter: number;
}

const forms: GokuForm[] = [
  { id: 'base', name: 'Base Goku', detail: 'Calm core / disciplined breath', power: 9_000, hairNote: 'Black hair · no aura', art: '/assets/goku-base-keyart.png', effect: 'calm', meter: 1 },
  { id: 'ssj1', name: 'Super Saiyan', detail: 'Solar ignition / aura active', power: 450_000, hairNote: 'Golden hair · yellow aura', art: '/assets/goku-ssj1-clean-alpha.png', effect: 'gold', meter: 3 },
  { id: 'ssj2', name: 'Super Saiyan 2', detail: 'Voltage breach / lightning active', power: 900_000, hairNote: 'Bright gold · electric sparks', art: '/assets/goku-ssj2-clean-alpha.png', effect: 'electric', meter: 5 },
  { id: 'ssj3', name: 'Super Saiyan 3', detail: 'Limit release / wind shear detected', power: 3_600_000, hairNote: 'Long golden hair · flowing aura', art: '/assets/goku-ssj3-grabcut-alpha.png', effect: 'wind', meter: 7 },
  { id: 'god', name: 'Super Saiyan God', detail: 'Divine resonance / ember drift', power: 25_000_000, hairNote: 'Crimson hair · elegant red aura', art: '/assets/goku-god-repaired-rembg.png', effect: 'embers', meter: 8 },
  { id: 'blue', name: 'Super Saiyan Blue', detail: 'God ki stabilized / energy wave field', power: 120_000_000, hairNote: 'Cyan hair · blue aura', art: '/assets/goku-blue-clean-alpha.png', effect: 'waves', meter: 10 },
  { id: 'kaioken', name: 'SS Blue Kaioken', detail: 'Overdrive active / heartbeat distortion', power: 500_000_000, hairNote: 'Cyan hair · red Kaioken overlay', art: '/assets/goku-kaioken-repaired-rembg.png', effect: 'kaioken', meter: 12 },
  { id: 'ultra', name: 'Ultra Instinct', detail: 'Autonomous response / divine calm', power: 1_000_000_000, hairNote: 'Silver hair · silver, blue and violet aura', art: '/assets/goku-ultra-instinct-clean-alpha.png', effect: 'ultra', meter: 12 },
];

const template = document.querySelector<HTMLTemplateElement>('#game-template');

if (!template) {
  throw new Error('Game template is unavailable.');
}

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
        `left:${Math.random() * 100}%`,
        `top:${Math.random() * 100}%`,
        `width:${size}px`,
        `height:${size}px`,
        `--opacity:${(Math.random() * 0.7 + 0.15).toFixed(2)}`,
        `--duration:${(Math.random() * 9 + 8).toFixed(2)}s`,
        `--delay:-${(Math.random() * 16).toFixed(2)}s`,
      ].join(';');
      fragment.append(particle);
    }

    this.ambientLayer.append(fragment);
  }

  burst(form: GokuForm): void {
    this.burstLayer.replaceChildren();
    const fragment = document.createDocumentFragment();
    const maxCount = form.id === 'ultra' ? 54 : form.id === 'kaioken' ? 50 : form.id === 'ssj3' ? 44 : 36;
    const count = this.compactMode ? Math.ceil(maxCount * 0.72) : maxCount;

    for (let index = 0; index < count; index += 1) {
      const particle = document.createElement('span');
      const angle = Math.random() * Math.PI * 2;
      const radius = 90 + Math.random() * (form.id === 'kaioken' ? 310 : 230);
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

/** Owns the game state, transformation pacing, counter animation, and effect rendering. */
class TransformationGame {
  private readonly game: HTMLDivElement;
  private readonly button: HTMLButtonElement;
  private readonly formName: HTMLHeadingElement;
  private readonly formDetail: HTMLParagraphElement;
  private readonly fighterArt: HTMLImageElement;
  private readonly power: HTMLSpanElement;
  private readonly powerLabel: HTMLParagraphElement;
  private readonly formItems: NodeListOf<HTMLLIElement>;
  private readonly meterBars: NodeListOf<HTMLElement>;
  private readonly effectLayer: HTMLDivElement;
  private readonly particles: ParticleField;
  private currentIndex = 0;
  private isTransforming = false;
  private powerAnimation?: number;
  private readonly compactMode = window.matchMedia('(max-width: 760px), (max-height: 700px)').matches;

  constructor() {
    this.game = this.mustQuery<HTMLDivElement>('#game');
    this.button = this.mustQuery<HTMLButtonElement>('#transform-button');
    this.formName = this.mustQuery<HTMLHeadingElement>('#form-name');
    this.formDetail = this.mustQuery<HTMLParagraphElement>('#form-detail');
    this.fighterArt = this.mustQuery<HTMLImageElement>('#fighter-art');
    this.power = this.mustQuery<HTMLSpanElement>('#power-value');
    this.powerLabel = this.mustQuery<HTMLParagraphElement>('#power-profile');
    this.formItems = document.querySelectorAll<HTMLLIElement>('.form-item');
    this.meterBars = document.querySelectorAll<HTMLElement>('.meter i');
    this.effectLayer = this.mustQuery<HTMLDivElement>('#character-effects');
    this.particles = new ParticleField(
      this.mustQuery<HTMLDivElement>('#ambient-particles'),
      this.mustQuery<HTMLDivElement>('#burst-particles'),
    );

    const requestedForm = new URLSearchParams(window.location.search).get('form') as FormId | null;
    const requestedIndex = forms.findIndex((form) => form.id === requestedForm);
    if (requestedIndex >= 0) this.currentIndex = requestedIndex;

    this.renderForm(forms[this.currentIndex], false);
    this.button.addEventListener('click', () => this.transform());
    document.addEventListener('keydown', (event) => {
      if (event.code === 'Space' && !event.repeat) {
        event.preventDefault();
        this.transform();
      }
    });
  }

  private mustQuery<T extends Element>(selector: string): T {
    const element = document.querySelector<T>(selector);
    if (!element) throw new Error(`Required element missing: ${selector}`);
    return element;
  }

  private async transform(): Promise<void> {
    if (this.isTransforming) return;
    this.isTransforming = true;
    this.button.disabled = true;
    this.button.classList.add('is-charging');
    this.button.querySelector('.button-main')!.textContent = 'CHARGING FIELD';

    // Audio placeholder: create an HTMLAudioElement here once a licensed transformation SFX file is supplied.
    // Example: new Audio('/assets/transform.mp3').play();
    await this.wait(115);

    this.currentIndex = (this.currentIndex + 1) % forms.length;
    const nextForm = forms[this.currentIndex];
    this.renderForm(nextForm, true);
    await this.wait(280);

    this.button.classList.remove('is-charging');
    this.button.querySelector('.button-main')!.textContent = 'INITIATE NEXT FORM';
    this.button.disabled = false;
    this.isTransforming = false;
  }

  private renderForm(form: GokuForm, shouldFlash: boolean): void {
    this.game.className = `game form-${form.id}`;
    if (form.id === 'kaioken') this.game.classList.add('is-kaioken');
    if (shouldFlash) {
      this.game.classList.add('is-flashing');
      if (form.id === 'ssj2' || form.id === 'ssj3' || form.id === 'kaioken') this.game.classList.add('is-impact');
      window.setTimeout(() => this.game.classList.remove('is-flashing', 'is-impact'), 430);
    }

    this.formName.textContent = form.name;
    this.formDetail.textContent = form.detail;
    this.fighterArt.src = form.art;
    this.powerLabel.textContent = form.hairNote;
    this.game.setAttribute('aria-label', `Current form: ${form.name}. Power level ${form.power.toLocaleString()}.`);

    this.formItems.forEach((item, index) => item.classList.toggle('active', index === this.currentIndex));
    this.meterBars.forEach((bar, index) => bar.classList.toggle('active', index < form.meter));

    this.renderEffects(form.effect);
    this.particles.burst(form);
    this.animatePower(form.power);
  }

  private renderEffects(effect: GokuForm['effect']): void {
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

    if (effect === 'electric' || effect === 'kaioken' || effect === 'ultra') addEffect('spark', effect === 'kaioken' ? 34 : effect === 'ultra' ? 34 : 28);
    if (effect === 'wind') addEffect('wind', 20);
    if (effect === 'embers') addEffect('ember', 40);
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
      const eased = 1 - Math.pow(1 - progress, 4);
      const value = Math.round(target * eased);
      this.power.textContent = value.toLocaleString('en-US');
      if (progress < 1) this.powerAnimation = requestAnimationFrame(tick);
    };

    this.powerAnimation = requestAnimationFrame(tick);
  }

  private wait(milliseconds: number): Promise<void> {
    return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
  }
}

new TransformationGame();
