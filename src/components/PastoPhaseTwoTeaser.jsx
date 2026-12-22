import { CalendarHeart, Route, Car, BellRing } from 'lucide-react';

export function PastoPhaseTwoTeaser() {
  return (
    <section className="card phase2-card">
      <div className="card-header" style={{ flexWrap: 'wrap' }}>
        <div>
          <span className="eyebrow" style={{ color: 'var(--ok)' }}>
            Hoja de ruta · Fase 2
          </span>
          <h3 className="section-title" style={{ marginTop: 4 }}>
            Especial San Juan de Pasto
          </h3>
          <p className="section-sub">
            El backend ya incluye el modelo <strong>LocalEvent</strong> para sumar contenido hiperlocal de la ciudad sorpresa.
          </p>
        </div>
        <span className="badge badge-ok">Próximamente</span>
      </div>

      <div className="phase2-pillars">
        <div className="pillar">
          <CalendarHeart size={18} color="var(--accent)" />
          <h4>Agenda y Carnaval</h4>
          <p>Eventos culturales, programación del Carnaval de Negros y Blancos y actividades cívicas.</p>
        </div>
        <div className="pillar">
          <Route size={18} color="var(--info)" />
          <h4>Corredores y vías</h4>
          <p>Estado referencial de la Panamericana, vía al aeropuerto Antonio Nariño y cierres viales.</p>
        </div>
        <div className="pillar">
          <Car size={18} color="var(--ok)" />
          <h4>Servicios al conductor</h4>
          <p>Directorio curado de parqueaderos, grúas, talleres y puntos de pago de comparendos.</p>
        </div>
        <div className="pillar">
          <BellRing size={18} color="var(--warn)" />
          <h4>Alertas por placa</h4>
          <p>Guarda tu placa y recibe aviso cuando cambie la rotación semanal en Pasto.</p>
        </div>
      </div>
    </section>
  );
}
