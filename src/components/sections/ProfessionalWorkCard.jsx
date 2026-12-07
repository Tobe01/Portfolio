import { getValidCtas } from "../../data/professionalWork";

const BADGE_LIMIT = 3;

function ProfessionalWorkCard({ item, onOpen }) {
  const ctas = getValidCtas(item.ctas);

  return (
    <article className="work-card">
      <div className="work-card__visual">
        {item.coverImage ? (
          <img
            alt={`${item.name} preview`}
            className="work-card__image"
            loading="lazy"
            src={item.coverImage}
          />
        ) : null}
      </div>

      <div className="work-card__body">
        <h3 className="professional-work-card__title">{item.name}</h3>
        <p className="company-name">{item.companyName}</p>
        <p className="work-card__description">{item.description}</p>
        <button
          aria-label={`Open project details for ${item.name}`}
          className="work-card__details"
          onClick={() => onOpen(item.id)}
          type="button"
        >
          Details <span aria-hidden="true">⟶</span>
        </button>

        {ctas.length ? (
          <div className="work-card__ctas">
            {ctas.map((cta) => (
              <a
                className="work-card__cta"
                href={cta.url}
                key={cta.url}
                rel="noreferrer"
                target="_blank"
              >
                {cta.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export default ProfessionalWorkCard;
