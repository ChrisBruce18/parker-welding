import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import PhotoGallery from "./components/PhotoGallery";

const imageDirectory = path.join(process.cwd(), "public", "images");

const photos = fs
  .readdirSync(imageDirectory)
  .filter(
    (file) =>
      /\.(jpg|jpeg|png|webp)$/i.test(file) &&
      file !== "welder-at-work.jpg"
  )
  .sort();

const capabilities = [
  {
    number: "01",
    title: "Custom Fabrication",
    description:
      "Structural steel, sheet metal, brackets, frames, assemblies, custom components, and one-off metalwork built to specific requirements.",
  },
  {
    number: "02",
    title: "Welding",
    description:
      "MIG, TIG, and stick welding for fabrication, repairs, modifications, and custom projects across a range of materials and applications.",
  },
  {
    number: "03",
    title: "Repairs & Custom Builds",
    description:
      "Equipment repairs, trailer and vehicle modifications, machinery projects, and practical solutions for specialized applications.",
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Parker Welding home">
          PARKER <span>WELDING</span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <a href="#capabilities">Capabilities</a>
          <a href="#work">Selected Work</a>
          <a href="#about">About</a>
          <a href="#contact" className="nav-contact">
            Contact
          </a>
        </nav>
      </header>

      <main id="top">
        {/* INTRODUCTION */}
        <section className="intro-section">
          <div className="section-kicker">
            <span className="kicker-line" />
            WELDING · FABRICATION · CUSTOM BUILDS
          </div>

          <h1>
            Custom Fabrication.
            <br />
            <span>Built to Work.</span>
          </h1>

          <p className="intro-lead">
            Welding, fabrication, repairs, and custom metalwork.
          </p>

          <div className="intro-copy">
            <p>
              Parker Welding provides practical metalworking services for
              projects of all sizes and levels of complexity. From
              straightforward repairs and modifications to custom components,
              specialized fabrication, and complete equipment builds, the shop
              brings together hands-on skills to get the work done.
            </p>

            <p>
              With experience across welding, fabrication, and practical
              problem-solving, Parker Welding can approach a project from
              multiple directions. Whether a job calls for a single replacement
              part, a structural assembly, a modified piece of equipment, or
              something built from the ground up, the focus remains on
              understanding the requirements and producing work that serves its
              intended purpose.
            </p>

            <p>
              Every project presents a different set of challenges. Materials,
              dimensions, operating conditions, and the demands of the finished
              product all matter. The work begins with understanding what needs
              to be accomplished and determining a practical way to accomplish
              it.
            </p>
          </div>

          <div className="intro-divider" />

          <div className="intro-secondary">
            <h2>A versatile shop for practical work.</h2>
            <p>
              Parker Welding takes on a wide variety of metalworking projects,
              combining hands-on fabrication experience with practical welding
              and repair work. This range makes it possible to handle individual
              operations as well as projects that require several steps
              working together.
            </p>
            <p>
              From welding and cutting to fitting, assembly, and repair, the
              emphasis is on capable workmanship, attention to detail, and
              getting the finished job right.
            </p>
          </div>

          <a className="text-link" href="#capabilities">
            Explore shop capabilities <span>↓</span>
          </a>
        </section>

        {/* CAPABILITIES */}
        <section className="capabilities-section" id="capabilities">
          <div className="section-heading">
            <div>
              <div className="section-kicker">
                <span className="kicker-line" />
                WHAT THE SHOP DOES
              </div>
              <h2>Capabilities</h2>
            </div>
            <p>
              A range of metalworking services, brought together to meet the
              needs of each individual project.
            </p>
          </div>

          <div className="capabilities-grid">
            {capabilities.map((item) => (
              <article className="capability-card" key={item.number}>
                <span className="capability-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* SELECTED WORK */}
        <section className="work-section" id="work">
          <div className="section-heading work-heading">
            <div>
              <div className="section-kicker">
                <span className="kicker-line" />
                A LOOK AT THE WORK
              </div>
              <h2>Selected Work</h2>
            </div>
            <p>
              Every project has its own requirements. These photographs offer
              a look at the range of work undertaken by Parker Welding.
            </p>
          </div>

          <PhotoGallery photos={photos} />
        </section>

        {/* ABOUT */}
        <section className="about-section" id="about">
          <div className="section-kicker">
            <span className="kicker-line" />
            ABOUT THE SHOP
          </div>

          <div className="about-content">
            <h2>Experience across the work. Attention to the details.</h2>
            <div className="about-copy">
              <p>
                Parker Welding is a versatile metalworking shop built around
                hands-on experience and practical knowledge. Projects vary,
                and so do their requirements.
              </p>
              <p>
                The approach is straightforward: understand the job, determine
                what needs to be done, and put the necessary skills and
                equipment to work.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="contact-layout">
            <div className="contact-copy">
              <div className="section-kicker">
                <span className="kicker-line" />
                GET IN TOUCH
              </div>

              <h2>Have a project in mind?</h2>

              <p>
                Whether you need something fabricated, welded, repaired, or
                modified, get in touch to discuss the project and its
                requirements.
              </p>

              <div
                className="contact-details"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "20px",
                  marginTop: "32px",
                }}
              >
                <a
                  href="tel:+18504573511"
                  style={{
                    color: "var(--text)",
                    fontSize: "15px",
                    lineHeight: 1.8,
                    textDecoration: "none",
                  }}
                >
                  (850) 457-3511
                </a>

                <a
                  href="mailto:parkerweldingllc@gmail.com"
                  style={{
                    color: "var(--text)",
                    fontSize: "15px",
                    lineHeight: 1.8,
                    textDecoration: "none",
                  }}
                >
                  parkerweldingllc@gmail.com
                </a>

                <p
                  style={{
                    margin: 0,
                    color: "var(--text)",
                    fontSize: "15px",
                    lineHeight: 1.8,
                  }}
                >
                  4406 W Jackson St
                  <br />
                  Pensacola, FL 32506
                </p>
              </div>
            </div>

            <div className="contact-image">
              <Image
                src="/images/welder-at-work.jpg"
                alt="Welder working on a metal fabrication project"
                width={900}
                height={650}
                sizes="(max-width: 768px) 100vw, 45vw"
                className="contact-welder-photo"
              />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#top">
          PARKER <span>WELDING</span>
        </a>

        <span className="footer-caption">
          CUSTOM FABRICATION. BUILT TO WORK.
        </span>

        <a className="back-to-top" href="#top">
          BACK TO TOP ↑
        </a>
      </footer>
    </>
  );
}