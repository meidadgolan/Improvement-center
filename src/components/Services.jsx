import React from 'react';
import { Link } from 'react-router-dom';

const topServices = [
  {
    title: 'תנועה ושיקום עד הבית',
    subtitle: 'מחזירים את הביטחון והתפקוד!',
    desc: 'כשקשה לקום, ההליכה פחות יציבה או שהגוף כבר לא מרגיש כמו פעם – אנחנו מגיעים אליכם עד הבית, מבצעים אבחון ראשוני ובונים תוכנית מותאמת באופן אישי. השירות ניתן בליווי צוות מקצועי, כדי לשפר את התנועה, לחזק את הביטחון ולשמור על עצמאות ביום־יום.',
    link: null,
    linkText: null
  },
  {
    title: 'צוות רב־מקצועי',
    subtitle: 'אתם לא לבד!',
    desc: 'הצוות שלנו כולל פיזיותרפיסטים, מאמנים מוסמכים, רופאים ואנשי מקצוע נוספים, הפועלים יחד לבניית תהליך יעיל ומדויק ככל האפשר. במטרה לעזור לכם להרגיש בטוחים יותר ולחיות עצמאיים יותר.',
    link: null,
    linkText: null
  }
];

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <h2 className="section-title">הדרך שלנו לעזור לכם</h2>
        {/* Top Grid: 3 Cards */}
        <div className="services-top-grid">
          {topServices.map((service, index) => (
            <div key={index} className="assuta-card">
              <h3 className="card-title">{service.title}</h3>
              <div className="card-divider"></div>
              {service.subtitle && <p className="card-subtitle-text">{service.subtitle}</p>}
              <p className="card-desc">{service.desc}</p>
              {service.link && (
                <Link to={service.link} className="card-link-btn">
                  {service.linkText}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Grid: Split Wide Cards */}
        <div className="services-bottom-grid">
          {/* Text Card */}
          <div className="assuta-card wide-text-card">
            <h3 className="card-title">אבחון מקיף וממפה יכולות</h3>
            <div className="card-divider"></div>
            <p className="card-desc">
              האבחון מאפשר לנו למפות את המצב הקיים ואת היכולות הקיימות:
            </p>
            <ul className="peilim-list">
              <li>כוח שריר</li>
              <li>שיווי משקל סטטי ודינמי</li>
              <li>יכולות תנועה וטווחי תנועה במפרקים</li>
              <li>כאבים, מחלות רקע והמצב הרפואי</li>
              <li>התפקוד ביום־יום</li>
            </ul>
            <p className="card-footer-text">
              כך אנחנו מבינים מה עבד ומה לא עבד עד עכשיו,
              ואיך אפשר להביא לשיפור במצב התפקודי.
            </p>
          </div>

          {/* Image Card */}
          <div className="assuta-card-image">
            <img src="/assessment-progress.webp" alt="אבחון ראשוני עד הבית, מפת הגוף ומעקב לאורך התהליך" />
          </div>
        </div>

        <div className="services-cta">
          <Link to="/contact" className="services-cta-btn">לתיאום אבחון ראשוני</Link>
        </div>
      </div>

      <style>{`
        .services-section {
          padding: 1.5rem 0;
        }

        .services-top-grid {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .services-bottom-grid {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .assuta-card {
          background: white;
          border-radius: 1.25rem;
          padding: 1.5rem;
          box-shadow: var(--shadow-card);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border: 1px solid transparent;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          min-height: auto;
        }

        .assuta-card:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-hover);
        }

        .wide-text-card {
          align-items: flex-start;
          text-align: right;
          justify-content: center;
        }
        .wide-text-card .card-divider {
          margin-right: 0;
        }

        .assuta-card-image {
          border-radius: 1.25rem;
          overflow: hidden;
          box-shadow: var(--shadow-card);
          aspect-ratio: 4 / 5;
          order: -1;
        }
        .assuta-card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .assuta-card-image:hover img {
          transform: scale(1.05);
        }

        .card-title {
          font-size: 1.3rem;
          font-weight: 300;
          color: var(--color-accent);
          margin-bottom: 0.75rem;
        }

        .card-divider {
          width: 40px;
          height: 3px;
          background: var(--color-secondary-green);
          margin-bottom: 1rem;
          border-radius: 2px;
        }

        .card-subtitle-text {
          color: var(--color-accent);
          font-weight: 600;
          font-size: 1rem;
          margin-bottom: 0.5rem;
        }

        .card-desc {
          color: var(--color-text-main);
          font-size: 0.95rem;
          line-height: 1.6;
        }

        .card-link-btn {
          margin-top: auto;
          padding: 0.75rem 1.5rem;
          background: var(--color-secondary-green-gradient);
          color: white;
          font-weight: 600;
          font-size: 0.95rem;
          border-radius: 0.75rem;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          display: inline-block;
        }
        .card-link-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          color: white;
        }

        .text-link {
          padding: 0.75rem 1.5rem;
          background: var(--color-secondary-green-gradient);
          color: white;
          font-weight: 600;
          font-size: 0.95rem;
          border-radius: 0.75rem;
          margin-top: 1rem;
          display: inline-flex;
          align-items: center;
          align-self: center;
          gap: 0.5rem;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .text-link:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          color: white;
        }

        .services-cta {
          display: flex;
          justify-content: center;
          margin-top: 1.5rem;
        }
        .services-cta-btn {
          padding: 0.9rem 2.25rem;
          background: var(--color-secondary-green-gradient);
          color: white;
          font-weight: 700;
          font-size: 1.05rem;
          border-radius: 0.9rem;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .services-cta-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          color: white;
        }

        .card-subtitle {
          color: var(--color-accent);
          font-weight: 600;
          font-size: 0.95rem;
          margin-top: 0.75rem;
          margin-bottom: 0.5rem;
        }

        .peilim-list {
          list-style: disc;
          padding-right: 1.25rem;
          margin-bottom: 0.75rem;
          color: var(--color-text-main);
          font-size: 0.9rem;
        }
        .peilim-list li {
          margin-bottom: 0.35rem;
          line-height: 1.5;
        }

        .card-footer-text {
          color: var(--color-text-muted);
          font-size: 0.85rem;
          line-height: 1.5;
          font-style: italic;
        }

        @media (min-width: 768px) {
          .services-section {
            padding: 3rem 0;
          }
          .services-top-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 1.5rem;
            margin-bottom: 1.5rem;
          }
          .services-bottom-grid {
            display: grid;
            grid-template-columns: 2fr 1fr;
            gap: 1.5rem;
          }
          .assuta-card {
            border-radius: 1.5rem;
            padding: 2.5rem 2rem;
            min-height: 280px;
          }
          .wide-text-card {
            min-height: 450px;
          }
          .card-subtitle {
            font-size: 1.05rem;
            margin-top: 1rem;
          }
          .peilim-list {
            font-size: 1rem;
            padding-right: 1.5rem;
            margin-bottom: 1rem;
          }
          .peilim-list li {
            margin-bottom: 0.5rem;
          }
          .card-footer-text {
            font-size: 0.95rem;
          }
          .assuta-card-image {
            border-radius: 1.5rem;
            aspect-ratio: auto;
            min-height: 350px;
            height: 100%;
            order: 0;
          }
          .assuta-card-image img {
            object-position: top center;
          }
          .card-title {
            font-size: 1.8rem;
            margin-bottom: 1rem;
          }
          .card-divider {
            margin-bottom: 1.5rem;
          }
          .card-desc {
            font-size: 1.1rem;
          }
          .card-subtitle-text {
            font-size: 1.15rem;
            margin-bottom: 0.75rem;
          }
          .card-link-btn,
          .text-link {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
