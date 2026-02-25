export default function AboutUs() {
  return (
    <div className="bg-white text-gray-800">
      {/* ================= INTRO ================= */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl font-extrabold text-indigo-700">
            About Nexston Corporations Pvt Ltd
          </h1>
          <p className="mt-6 max-w-3xl text-gray-700 leading-relaxed">
            Nexston Corporations Pvt Ltd is a digital engineering company focused on
            building scalable, secure, and enterprise-ready technology solutions.
            We operate at the intersection of business strategy, modern software
            engineering, and workforce development.
          </p>
        </div>
      </section>

      {/* ================= WHO WE SERVE ================= */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-indigo-700 mb-8">
            Who We Work With
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <InfoCard
              title="Enterprises & Businesses"
              text="We partner with organizations to design, build, and maintain
              digital systems that support growth, automation, and long-term
              operational efficiency."
            />
            <InfoCard
              title="Academic Institutions"
              text="We collaborate with colleges and universities to align academic
              learning with real corporate engineering practices."
            />
            <InfoCard
              title="Students & Early Professionals"
              text="Through internships and live projects, we prepare the next
              generation of engineers for real-world industry demands."
            />
          </div>
        </div>
      </section>

      {/* ================= WHAT WE DO ================= */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-indigo-700 mb-8">
            What We Do
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            <InfoCard
              title="Digital Engineering"
              text="We develop cloud-native platforms, scalable SaaS applications,
              and automated enterprise workflows using modern architectures
              and industry best practices."
            />
            <InfoCard
              title="Cyber Security Services"
              text="Our security offerings include vulnerability assessments,
              penetration testing guidance, secure SDLC practices, and
              institutional cyber awareness programs."
            />
            <InfoCard
              title="AI & Data Solutions"
              text="We design AI-driven systems including chatbots, analytics
              pipelines, and machine learning solutions that transform raw
              data into actionable insights."
            />
          </div>
        </div>
      </section>

      {/* ================= WHY NEXSTON ================= */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-indigo-700 mb-8">
            Our Philosophy
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <InfoCard
              title="Industry-Aligned Learning"
              text="We believe education should mirror real engineering environments,
              not just theoretical instruction."
            />
            <InfoCard
              title="Engineering-First Execution"
              text="Every solution we deliver is designed with performance,
              security, scalability, and maintainability in mind."
            />
            <InfoCard
              title="Long-Term Partnerships"
              text="We focus on sustainable collaborations rather than short-term
              engagements, ensuring lasting value for our partners."
            />
          </div>
        </div>
      </section>

      {/* ================= IMPACT =================
      <section className="bg-indigo-700 py-20 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-10">
            Our Impact So Far
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <Stat value="24+" label="Enterprise Clients" />
            <Stat value="950+" label="Students Trained" />
            <Stat value="220+" label="Internships Delivered" />
            <Stat value="85+" label="Projects Completed" />
          </div>
        </div>
      </section> */}

      {/* ================= FOOTER INFO ================= */}
      <section className="py-20 bg-gray-900 text-gray-300">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-xl font-semibold text-white">
              Nexston Corporations Pvt Ltd
            </h3>
            <p className="mt-4 text-sm leading-relaxed">
              We deliver enterprise software solutions, digital engineering
              services, and industry-aligned skilling programs with a strong
              emphasis on real-world applicability and execution quality.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-3">
              Corporate Office
            </h4>
            <p className="text-sm">
              No. 4/461, 2nd Floor, Suite #697<br />
              Valamkottil Towers, Judgemukku<br />
              Kakkanad, Kochi - 682021
            </p>
            <p className="mt-3 text-sm">
              Email: support@nexston.in<br />
              Phone: +91 8301981869
            </p>
          </div>
        </div>

        <div className="mt-10 text-center text-sm text-gray-400">
          (c) 2026 Nexston Corporations Pvt Ltd. All rights reserved.
        </div>
      </section>
    </div>
  );
}

/* ================= REUSABLE COMPONENTS ================= */

function InfoCard({ title, text }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-semibold text-indigo-700 mb-2">
        {title}
      </h3>
      <p className="text-gray-600 leading-relaxed">{text}</p>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div>
      <p className="text-3xl font-extrabold">{value}</p>
      <p className="mt-1 text-sm opacity-90">{label}</p>
    </div>
  );
}
