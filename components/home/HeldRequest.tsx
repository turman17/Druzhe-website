/**
 * The held "Confirm and pay" request from the demo, twice: with the real values the user sees,
 * and with the placeholders the model sees. Field names and values are the request's own, so
 * they are not translated.
 */
const FIELDS: [name: string, real: string, model: string][] = [
  ['cabin', 'Alder Point Cabin', 'Alder Point Cabin'],
  ['dates', 'Fri 4 Dec – Sun 6 Dec 2026', 'Fri 4 Dec – Sun 6 Dec 2026'],
  ['name', 'Dana Whitfield', '{{profile.name}}'],
  ['email', 'dana.whitfield@example.com', '{{profile.email}}'],
  ['guests', '2', '2'],
  ['total', '$413', '$413'],
];

type Props = { youSee: string; modelSees: string; held: string; deny: string; approve: string };

export default function HeldRequest({ youSee, modelSees, held, deny, approve }: Props) {
  return (
    <div className="held-pair">
      <figure className="held held-user">
        <figcaption className="held-caption">{youSee}</figcaption>
        <div className="held-card">
          <div className="held-head">
            <span className="held-title">Confirm and pay</span>
            <span className="held-badge">{held}</span>
          </div>
          <Request column={1} />
          {/* Decorative: this is a picture of the approval, not a control */}
          <div className="held-actions" aria-hidden="true">
            <span className="held-btn">{deny}</span>
            <span className="held-btn held-btn-primary">{approve}</span>
          </div>
        </div>
      </figure>
      <figure className="held held-model">
        <figcaption className="held-caption">{modelSees}</figcaption>
        <div className="held-card">
          <Request column={2} />
        </div>
      </figure>
    </div>
  );
}

function Request({ column }: { column: 1 | 2 }) {
  return (
    <dl className="held-req">
      <div className="held-line">
        <dt>POST</dt>
        <dd>larchwick.test/cabins/book</dd>
      </div>
      {FIELDS.map((f) => (
        <div key={f[0]} className={f[1] !== f[2] ? 'held-line held-secret' : 'held-line'}>
          <dt>{f[0]}</dt>
          <dd>{f[column]}</dd>
        </div>
      ))}
    </dl>
  );
}
