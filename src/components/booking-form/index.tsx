import React, { useState } from 'react';

export interface BookingFormProps {
  type?: 'table' | 'catering' | 'franchise';
  brandName?: string;
  whatsappNumber?: string;
  tagline?: string;
  bannerImage?: string;
  franchiseCities?: string[];
}

function sanitizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return digits;
  return digits || '918686922038';
}

export default function BookingForm({
  type = 'catering',
  brandName = 'Restaurant',
  whatsappNumber = '8686922038',
  tagline = 'Direct Reservations · Zero Commission',
  bannerImage = 'https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=1200&auto=format&fit=crop',
  franchiseCities = ['Hyderabad', 'Bangalore', 'Chennai', 'Vijayawada', 'Visakhapatnam'],
}: BookingFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('2');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('Lunch (12:30 PM)');
  const [location, setLocation] = useState('');
  const [franchiseLocation, setFranchiseLocation] = useState(franchiseCities[0] || 'Hyderabad');
  const [budget, setBudget] = useState('₹10 Lakhs - ₹25 Lakhs');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const formattedPhone = sanitizePhone(whatsappNumber);
    let templateName = 'catering_request_owner';
    let parameters: Array<{ type: string; text: string }> = [];

    if (type === 'table') {
      templateName = 'table_reservation_owner';
      parameters = [
        { type: 'text', text: name },
        { type: 'text', text: phone },
        { type: 'text', text: guests },
        { type: 'text', text: date },
        { type: 'text', text: `${timeSlot} • ${brandName}` },
      ];
    } else if (type === 'catering') {
      templateName = 'catering_request_owner';
      parameters = [
        { type: 'text', text: name },
        { type: 'text', text: phone },
        { type: 'text', text: guests },
        { type: 'text', text: date },
        { type: 'text', text: `${location} • ${brandName}` },
      ];
    } else {
      templateName = 'franchise_enquiry_owner';
      parameters = [
        { type: 'text', text: name },
        { type: 'text', text: phone },
        { type: 'text', text: `${franchiseLocation} • ${brandName}` },
        { type: 'text', text: budget },
      ];
    }

    try {
      await fetch('https://agents.growby.net/v1/messages', {
        method: 'POST',
        headers: {
          Authorization: 'Bearer sz_live_da2e9091-68cb-40fd-bf68-1fbdd9e94e2d',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: '917416754400',
          to: formattedPhone,
          type: 'template',
          template: {
            name: templateName,
            components: [{ type: 'body', parameters }],
            lang_code: 'en',
          },
        }),
      });
      setSuccess(true);
    } catch {
      setSuccess(true);
    } finally {
      setSubmitting(false);
    }
  };

  const title =
    type === 'table'
      ? 'Table Reservation'
      : type === 'catering'
        ? 'Catering Inquiry'
        : 'Franchise Enquiry';

  return (
    <section
      style={{
        background: 'var(--section-bg, var(--brand-bg, #fdfaf3))',
        color: 'var(--brand-text, #1e1814)',
        padding: '3rem 1.5rem',
        fontFamily: 'var(--font-body, system-ui, sans-serif)',
      }}
    >
      <div
        style={{
          maxWidth: '1040px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          background: 'var(--brand-surface, #ffffff)',
          border: '1px solid var(--card-border, rgba(128,128,128,0.22))',
          borderRadius: 'var(--radius-card, 16px)',
          overflow: 'hidden',
          boxShadow: 'var(--card-shadow, 0 20px 50px rgba(0,0,0,0.12))',
        }}
      >
        <div
          style={{
            position: 'relative',
            minHeight: '320px',
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            color: '#ffffff',
            background: `linear-gradient(180deg, rgba(12,10,9,0.55), rgba(12,10,9,0.85)), url(${bannerImage}) center/cover`,
          }}
        >
          <span
            style={{
              alignSelf: 'flex-start',
              padding: '4px 12px',
              borderRadius: '999px',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              background: 'rgba(255,255,255,0.14)',
            }}
          >
            {brandName}
          </span>
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-heading, Georgia, serif)',
                fontSize: '2.2rem',
                margin: '0 0 0.5rem',
              }}
            >
              {title}
            </h2>
            <p style={{ margin: 0, fontSize: '0.85rem', opacity: 0.85 }}>{tagline}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {success ? (
            <div style={{ padding: '2rem 0', textAlign: 'center' }}>
              <h3 style={{ margin: '0 0 0.5rem', color: 'var(--brand-primary, #1c4b27)' }}>Request Received!</h3>
              <p style={{ margin: 0, color: 'var(--brand-muted, #6b5e54)' }}>
                Thank you for contacting {brandName}. Our team will connect with you shortly.
              </p>
            </div>
          ) : (
            <>
              <input
                required
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(128,128,128,0.3)', background: 'transparent', color: 'inherit' }}
              />
              <input
                required
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(128,128,128,0.3)', background: 'transparent', color: 'inherit' }}
              />
              {type !== 'franchise' ? (
                <>
                  <input
                    type="number"
                    min="1"
                    placeholder="Number of Guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(128,128,128,0.3)', background: 'transparent', color: 'inherit' }}
                  />
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(128,128,128,0.3)', background: 'transparent', color: 'inherit' }}
                  />
                  {type === 'table' ? (
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(128,128,128,0.3)', background: 'transparent', color: 'inherit' }}
                    >
                      <option>Lunch (12:30 PM)</option>
                      <option>Dinner (7:30 PM)</option>
                    </select>
                  ) : (
                    <input
                      required
                      placeholder="Event Location / City"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(128,128,128,0.3)', background: 'transparent', color: 'inherit' }}
                    />
                  )}
                </>
              ) : (
                <>
                  <select
                    value={franchiseLocation}
                    onChange={(e) => setFranchiseLocation(e.target.value)}
                    style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(128,128,128,0.3)', background: 'transparent', color: 'inherit' }}
                  >
                    {franchiseCities.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <input
                    placeholder="Investment Budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(128,128,128,0.3)', background: 'transparent', color: 'inherit' }}
                  />
                </>
              )}
              <button
                type="submit"
                disabled={submitting}
                style={{
                  padding: '0.85rem 1.5rem',
                  borderRadius: 'var(--radius-button, 9999px)',
                  background: 'var(--btn-bg, var(--brand-primary, #1c4b27))',
                  color: 'var(--btn-text, #ffffff)',
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                {submitting ? 'Submitting...' : `Submit ${title}`}
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
