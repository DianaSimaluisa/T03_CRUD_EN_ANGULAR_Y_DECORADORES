import { Component, output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-portada-tienda',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero-wrap">
      <div class="hero-card">
        <div class="hero-texto">
          <span class="hero-kicker">⚡ GADGETS DE NUEVA GENERACIÓN</span>
          <h2 class="hero-titulo">
            TECNOLOGÍA QUE <span>IMPULSA</span> TU DÍA A DÍA
          </h2>
          <p class="hero-sub">
            Inteligente. Moderna. Sin límites. Explora tecnología lista para entrega inmediata en TechStore.
          </p>

          <div class="hero-acciones">
            <button type="button" class="btn-lima" (click)="irCatalogo.emit()">
              Explorar dispositivos →
            </button>
            <a routerLink="/tienda/carrito" class="btn-fantasma">
              Ver carrito
            </a>
          </div>
        </div>

        <div class="hero-visual">
          <img
            src="/hero-techstore2.png"
            alt="Dispositivos tecnológicos TechStore"
            class="hero-img"
          />
        </div>
      </div>

      <div class="pilares-oscuros">
        <p class="pilares-titulo">DISEÑADO PARA EL FUTURO</p>
        <div class="pilares-grid">
          <article class="pilar">
            <span class="pilar-icono">🧊</span>
            <h3>DISEÑO INNOVADOR</h3>
            <p>Creado con precisión y enfocado en la experiencia del usuario.</p>
          </article>

          <article class="pilar">
            <span class="pilar-icono">⚡</span>
            <h3>ALTO RENDIMIENTO</h3>
            <p>Tecnología rápida y eficiente en la que puedes confiar.</p>
          </article>

          <article class="pilar">
            <span class="pilar-icono">📡</span>
            <h3>CONECTIVIDAD TOTAL</h3>
            <p>Mantente conectado en cualquier lugar y momento.</p>
          </article>

          <article class="pilar">
            <span class="pilar-icono">🛡️</span>
            <h3>COMPRA SEGURA</h3>
            <p>Protección y control de stock en tiempo real para cada pedido.</p>
          </article>
        </div>
      </div>
    </section>
  `,
  styles: `
    .hero-wrap {
      display: flex;
      flex-direction: column;
      gap: 18px;
      margin-bottom: 24px;
    }

    .hero-card {
      position: relative;
      overflow: hidden;
      display: grid;
      grid-template-columns: 1.15fr 1fr;
      gap: 24px;
      align-items: center;
      padding: 32px;
      border-radius: 24px;
      border: 1px solid var(--border-subtle);
      background:
        radial-gradient(circle at 82% 35%, var(--lavender-glow) 0%, transparent 52%),
        var(--bg-surface);
      box-shadow: 0 12px 30px rgba(24, 20, 37, 0.06);
    }

    .hero-kicker {
      display: inline-block;
      font-size: 0.78rem;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: var(--lavender-accent);
      margin-bottom: 10px;
    }

    .hero-titulo {
      margin: 0;
      font-size: clamp(1.9rem, 3.4vw, 2.85rem);
      line-height: 1.04;
      font-weight: 900;
      color: var(--ink-primary);
    }

    .hero-titulo span {
      color: var(--lavender-accent);
    }

    .hero-sub {
      margin: 14px 0 22px;
      max-width: 44ch;
      color: var(--ink-secondary);
      line-height: 1.5;
    }

    .hero-acciones {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      align-items: center;
    }

    .btn-lima {
      background: var(--lime-cta);
      color: var(--ink-primary);
      border: none;
      border-radius: var(--radius-pill);
      padding: 12px 20px;
      font-weight: 800;
      cursor: pointer;
    }

    .btn-lima:hover {
      background: var(--lime-cta-hover);
    }

    .btn-fantasma {
      text-decoration: none;
      color: var(--ink-primary);
      background: rgba(255, 255, 255, 0.85);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-pill);
      padding: 11px 18px;
      font-weight: 700;
    }

    .hero-visual {
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .hero-img {
      width: 100%;
      max-height: 290px;
      object-fit: cover;
      border-radius: 18px;
    }

    .pilares-oscuros {
      background: var(--bg-dark);
      color: #ffffff;
      border-radius: 22px;
      padding: 24px 28px;
      box-shadow: 0 14px 32px rgba(24, 20, 37, 0.18);
    }

    .pilares-titulo {
      margin: 0 0 16px;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      color: #b7b1d6;
    }

    .pilares-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 18px;
    }

    .pilar {
      padding-right: 14px;
      border-right: 1px solid rgba(255, 255, 255, 0.12);
    }

    .pilar:last-child {
      border-right: none;
      padding-right: 0;
    }

    .pilar-icono {
      display: inline-block;
      font-size: 1.25rem;
      margin-bottom: 10px;
    }

    .pilar h3 {
      margin: 0 0 6px;
      font-size: 0.84rem;
      letter-spacing: 0.04em;
    }

    .pilar p {
      margin: 0;
      font-size: 0.8rem;
      line-height: 1.45;
      color: #c8c4dc;
    }

    @media (max-width: 920px) {
      .hero-card {
        grid-template-columns: 1fr;
        padding: 22px;
      }

      .pilares-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 560px) {
      .pilares-grid {
        grid-template-columns: 1fr;
      }

      .pilar {
        border-right: none;
        padding-right: 0;
        border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        padding-bottom: 12px;
      }

      .pilar:last-child {
        border-bottom: none;
        padding-bottom: 0;
      }
    }
  `,
})
export class PortadaTienda {
  irCatalogo = output<void>();
}
