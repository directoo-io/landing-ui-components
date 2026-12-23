import React from 'react';
import { AceternityStyleOnce } from '../../shared/aceternityStyles';

export default function NumberTickerSection({
  stats = [
    { value: '4.8★', label: 'Google Rating' },
    { value: '1,200+', label: 'Happy Guests' },
    { value: '45+', label: 'Signature Dishes' },
    { value: '30 Min', label: 'Direct Delivery' },
  ],
}: {
  stats?: Array<{ value: string; label: string }>;
}) {
  return (
    <section className="acet-wrap">
      <AceternityStyleOnce />
      <div className="acet-container" style={{ paddingTop: 48, paddingBottom: 48 }}>
        <div className="acet-ticker-grid">
          {stats.map((st, idx) => (
            <div key={idx} className="acet-card" style={{ padding: 24, textAlign: 'center' }}>
              <div className="acet-ticker-val">{st.value}</div>
              <div style={{ marginTop: 8, fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--acet-muted)' }}>
                {st.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
