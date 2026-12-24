export const diceStyles = `
.die-view { width: var(--s); height: var(--s); perspective: 900px; }
.die-tilt { width: 100%; height: 100%; transform-style: preserve-3d; }
.die-cube {
    position: relative; width: 100%; height: 100%;
    transform-style: preserve-3d;
    transition: transform 1.15s cubic-bezier(0.22, 0.9, 0.3, 1.04);
}
.die-face, .die-core { position: absolute; inset: 0; backface-visibility: hidden; }
.die-core { inset: 0.5%; background: #ece7dd; }
.die-face {
    display: grid; grid-template: repeat(3, 1fr) / repeat(3, 1fr);
    padding: 14%;
    border-radius: 0;
    background: radial-gradient(circle at 35% 30%, #ffffff, #f4f0e8 65%, #ebe6dc);
    box-shadow:
        inset 0 0 0 1px #e3ddd1,
        inset 0 0 calc(var(--s) * 0.1) rgba(120, 100, 70, 0.14);
}
.die-face > span { display: grid; place-items: center; }
.die-pip {
    width: 74%; aspect-ratio: 1; border-radius: 50%;
    background: radial-gradient(circle at 40% 35%, #3a3a3a, #111 70%);
    box-shadow: inset 0 calc(var(--s) * 0.02) calc(var(--s) * 0.025) rgba(0, 0, 0, 0.7),
        0 1px 0 rgba(255, 255, 255, 0.7);
}
@keyframes dice-drop {
    0% { opacity: 0; transform: translateY(-110vh) rotate(var(--spin)); }
    10% { opacity: 1; }
    70% { transform: translateY(0) rotate(0deg); }
    82% { transform: translateY(-6%) rotate(0deg); }
    100% { opacity: 1; transform: translateY(0) rotate(0deg); }
}
@keyframes dice-float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-7%); }
}
@keyframes dice-shadow {
    0%, 100% { transform: scaleX(1); opacity: 1; }
    50% { transform: scaleX(0.82); opacity: 0.6; }
}
@keyframes dice-shadow-in {
    0% { opacity: 0; transform: scaleX(0.3); }
    55% { opacity: 0; transform: scaleX(0.5); }
    70%, 100% { opacity: 1; transform: scaleX(1); }
}
@keyframes dice-hop {
    0%, 100% { transform: translateY(0); }
    40% { transform: translateY(-45%); }
    75% { transform: translateY(0); }
    87% { transform: translateY(-8%); }
}
.dice-drop { animation: dice-drop 1.1s cubic-bezier(0.45, 0, 0.3, 1) both; }
.dice-float { animation: dice-float 4.2s ease-in-out infinite; }
.dice-shadow { animation: dice-shadow-in 1.1s ease-out both, dice-shadow 4.2s ease-in-out infinite; }
.dice-hop { animation: dice-hop 1.15s ease-out; }
@media (prefers-reduced-motion: reduce) {
    .dice-drop, .dice-float, .dice-shadow, .dice-hop { animation: none; }
    .die-tilt { width: 100%; height: 100%; transform-style: preserve-3d; }
.die-cube { transition: none; }
}
`;
