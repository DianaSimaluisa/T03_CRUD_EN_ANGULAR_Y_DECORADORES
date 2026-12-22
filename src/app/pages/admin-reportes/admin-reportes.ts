import { Component, OnInit, inject, signal } from '@angular/core';
import { ReporteDashboard, ReportesService } from '../../services/reportes';

@Component({
  selector: 'app-admin-reportes',
  standalone: true,
  template: `
    <section class="reportes-wrap">
      <h2>Reportes del sistema</h2>

      @if (cargando()) {
        <p>Cargando reporte...</p>
      } @else if (error()) {
        <p class="alerta">{{ error() }}</p>
      } @else if (reporte(); as r) {
        <div class="grid-kpis">
          <article class="kpi-card">
            <span>Usuarios registrados</span>
            <strong>{{ r.total_usuarios }}</strong>
            <small>Clientes: {{ r.total_clientes }} · Admins: {{ r.total_admins }}</small>
          </article>

          <article class="kpi-card">
            <span>Producto más vendido</span>
            @if (r.producto_mas_vendido) {
              <strong>{{ r.producto_mas_vendido.nombre }}</strong>
              <small>{{ r.producto_mas_vendido.unidades }} unidades</small>
            } @else {
              <strong>Sin ventas aún</strong>
              <small>0 unidades</small>
            }
          </article>

          <article class="kpi-card">
            <span>Pedidos / Ingresos</span>
            <strong>{{ r.total_pedidos }}</strong>
            <small>Total: \${{ r.ingresos_totales }}</small>
          </article>
        </div>
      }
    </section>
  `,
  styles: [`
    .reportes-wrap { display: flex; flex-direction: column; gap: 18px; }
    .reportes-wrap h2 { margin: 0; color: var(--ink-primary); font-size: 1.55rem; }
    .grid-kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
    .kpi-card {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-left: 5px solid var(--lavender-accent);
      border-radius: var(--radius-card);
      padding: 18px 20px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      box-shadow: 0 8px 22px rgba(24, 20, 37, 0.05);
    }
    .kpi-card:nth-child(2) {
      background: var(--bg-dark);
      border-left-color: var(--lime-cta);
      color: #ffffff;
    }
    .kpi-card:nth-child(2) strong { color: #ffffff; }
    .kpi-card:nth-child(2) small { color: #c8c4dc; }
    .kpi-card strong { font-size: 1.55rem; color: var(--ink-primary); }
    .kpi-card small { color: var(--ink-secondary); }
    .alerta { color: #b42318; font-weight: 700; }

  `],
})
export class AdminReportes implements OnInit {
  private reportesService = inject(ReportesService);

  reporte = signal<ReporteDashboard | null>(null);
  cargando = signal(true);
  error = signal('');

  ngOnInit(): void {
    this.reportesService.obtenerDashboard().subscribe({
      next: (datos) => {
        this.reporte.set(datos);
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(err?.error?.detail ?? 'No se pudo cargar el reporte.');
        this.cargando.set(false);
      },
    });
  }
}
