<template>
  <div ref="cursor" class="cursor" aria-hidden="true">
    <span class="cursor-block"></span>
  </div>
</template>

<script>
// A square cursor that grows into an inverting block over links and buttons.
// It only switches on once a real mouse or pen moves, so touch devices and
// anyone using forced/high-contrast colours keep the native cursor.
const INTERACTIVE = 'a, button, [role="button"], summary, label, input, select, textarea';

export default {
  mounted() {
    if (window.matchMedia('(forced-colors: active)').matches) return;

    const root = document.documentElement;
    const el = this.$refs.cursor;
    let frame = null;
    let x = 0;
    let y = 0;

    this.onMove = (e) => {
      if (e.pointerType === 'touch') return;
      x = e.clientX;
      y = e.clientY;
      root.classList.add('has-custom-cursor');
      el.classList.add('is-visible');
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = null;
          el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        });
      }
    };
    this.onOver = (e) => {
      const target = e.target instanceof Element ? e.target : null;
      el.classList.toggle('is-link', !!(target && target.closest(INTERACTIVE)));
    };
    this.onDown = () => el.classList.add('is-down');
    this.onUp = () => el.classList.remove('is-down');
    this.onLeave = () => el.classList.remove('is-visible');

    window.addEventListener('pointermove', this.onMove, { passive: true });
    window.addEventListener('mouseover', this.onOver, { passive: true });
    window.addEventListener('pointerdown', this.onDown, { passive: true });
    window.addEventListener('pointerup', this.onUp, { passive: true });
    root.addEventListener('mouseleave', this.onLeave);
  },
  beforeDestroy() {
    const root = document.documentElement;
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('mouseover', this.onOver);
    window.removeEventListener('pointerdown', this.onDown);
    window.removeEventListener('pointerup', this.onUp);
    root.removeEventListener('mouseleave', this.onLeave);
    root.classList.remove('has-custom-cursor');
  },
};
</script>
