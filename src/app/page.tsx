import {
  Activity,
  ArrowUpRight,
  BellRing,
  Clock3,
  HeartPulse,
  Stethoscope,
  UsersRound,
} from "lucide-react";

const queue = [
  { token: "A-108", patient: "Maya Patel", type: "Urgent", wait: "04 min" },
  { token: "A-109", patient: "Ethan Cole", type: "Follow-up", wait: "11 min" },
  { token: "A-110", patient: "Nina Shah", type: "Routine", wait: "18 min" },
  { token: "A-111", patient: "Owen Brooks", type: "Routine", wait: "24 min" },
];

const doctors = [
  { name: "Dr. Sarah Chen", specialty: "Cardiology", load: 72, status: "Consulting" },
  { name: "Dr. Imani Reed", specialty: "Internal Medicine", load: 44, status: "Available" },
  { name: "Dr. Luis Romero", specialty: "Pulmonology", load: 58, status: "Consulting" },
];

export default function Home() {
  return (
    <main className="dashboard-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#overview" aria-label="MediFlow home">
          <span className="brand-mark">
            <HeartPulse size={21} strokeWidth={2.4} />
          </span>
          <span>
            Medi<span>Flow</span>
          </span>
        </a>

        <div className="system-status">
          <span className="status-dot" />
          All systems operational
        </div>

        <button className="profile" type="button" aria-label="Open user profile">
          <span className="avatar">SC</span>
          <span className="profile-copy">
            <strong>Dr. Sarah Chen</strong>
            <small>Cardiology</small>
          </span>
        </button>
      </header>

      <section className="hero" id="overview">
        <div>
          <p className="eyebrow">Saturday · Live operations</p>
          <h1>Clinical flow, without the friction.</h1>
          <p className="hero-copy">
            A live view of patient movement, wait-time risk, and available care capacity.
          </p>
        </div>
        <button className="alert-button" type="button">
          <BellRing size={18} />
          Emergency intake
          <ArrowUpRight size={17} />
        </button>
      </section>

      <section className="metrics" aria-label="Queue overview">
        <article className="metric-card metric-primary">
          <div className="metric-icon"><UsersRound size={20} /></div>
          <p>Patients waiting</p>
          <strong>24</strong>
          <span><b>↓ 12%</b> from last hour</span>
        </article>
        <article className="metric-card">
          <div className="metric-icon"><Clock3 size={20} /></div>
          <p>Average wait</p>
          <strong>18<span> min</span></strong>
          <span>Target is under 20 min</span>
        </article>
        <article className="metric-card">
          <div className="metric-icon"><Activity size={20} /></div>
          <p>Queue velocity</p>
          <strong>8.4<span> /hr</span></strong>
          <span><b>↑ 1.7</b> since 08:00</span>
        </article>
        <article className="metric-card">
          <div className="metric-icon"><Stethoscope size={20} /></div>
          <p>Active clinicians</p>
          <strong>7<span> of 9</span></strong>
          <span>2 available for dispatch</span>
        </article>
      </section>

      <section className="operations-grid">
        <article className="panel queue-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Outpatient · Wing A</p>
              <h2>Next in queue</h2>
            </div>
            <span className="live-pill"><i /> Live</span>
          </div>

          <div className="queue-list">
            {queue.map((item, index) => (
              <div className="queue-row" key={item.token}>
                <span className="position">{String(index + 1).padStart(2, "0")}</span>
                <span className="token">{item.token}</span>
                <span className="patient">
                  <strong>{item.patient}</strong>
                  <small>{item.type}</small>
                </span>
                <span className={`priority priority-${item.type.toLowerCase()}`}>{item.type}</span>
                <strong className="wait">{item.wait}</strong>
              </div>
            ))}
          </div>
        </article>

        <aside className="panel capacity-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Capacity signal</p>
              <h2>Clinical teams</h2>
            </div>
            <span className="capacity-score">68%</span>
          </div>

          <div className="doctor-list">
            {doctors.map((doctor) => (
              <div className="doctor" key={doctor.name}>
                <div className="doctor-heading">
                  <span>
                    <strong>{doctor.name}</strong>
                    <small>{doctor.specialty}</small>
                  </span>
                  <span className={doctor.status === "Available" ? "available" : "consulting"}>
                    {doctor.status}
                  </span>
                </div>
                <div className="load-track" aria-label={`${doctor.load}% capacity`}>
                  <span style={{ width: `${doctor.load}%` }} />
                </div>
              </div>
            ))}
          </div>

          <button className="balance-button" type="button">
            Balance workload
            <ArrowUpRight size={17} />
          </button>
        </aside>
      </section>
    </main>
  );
}
