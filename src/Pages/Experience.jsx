function Experience() {
  return (
    <main className="min-h-screen bg-[#1C2534] px-6 py-20 text-white sm:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Introduction */}
        <section className="mb-20 text-center">
  
          <h2 className="mb-4 text-2xl font-semibold sm:text-3xl">
            Full-Stack Web Developer
          </h2>

          <p className="mx-auto max-w-2xl text-gray-300 leading-7">
            Focused on building modern, responsive, and functional web
            applications that solve real-world problems through software
            development.
          </p>
        </section>

        {/* Software Development Experience */}
        <section className="mb-20">
          <h2 className="mb-10 text-center text-2xl font-bold sm:text-3xl">
            Software Development{" "}
            <span className="text-[#D868E8]">Experience</span>
          </h2>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Frontend Development */}
            <div className="rounded-2xl border border-[#70E7D5]/30 bg-[#192A3A] p-7 transition duration-300 hover:border-[#D868E8]">
              <h3 className="mb-6 text-xl font-bold text-[#70E7D5]">
                Frontend Development
              </h3>

              <ul className="space-y-4 text-gray-300">
                <li>• Responsive web development</li>
                <li>• React application development</li>
                <li>• Component-based architecture</li>
                <li>• Modern website styling</li>
                <li>• Interactive user interfaces</li>
              </ul>
            </div>

            {/* Full-Stack Development */}
            <div className="rounded-2xl border border-[#70E7D5]/30 bg-[#192A3A] p-7 transition duration-300 hover:border-[#D868E8]">
              <h3 className="mb-6 text-xl font-bold text-[#70E7D5]">
                Full-Stack Development
              </h3>

              <ul className="space-y-4 text-gray-300">
                <li>• Frontend and backend development</li>
                <li>• Server-side programming</li>
                <li>• Database management</li>
                <li>• API integration</li>
                <li>• Building complete web applications</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Future Technology Direction */}
        <section>
          <h2 className="mb-10 text-center text-2xl font-bold sm:text-3xl">
            Future Technology <span className="text-[#D868E8]">Direction</span>
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Backend */}
            <div className="rounded-xl border border-[#70E7D5]/30 bg-[#192A3A] p-6 text-center transition duration-300 hover:-translate-y-2 hover:border-[#D868E8]">
              <h3 className="mb-3 text-xl font-bold text-[#70E7D5]">
                Backend Development
              </h3>
              <p className="text-gray-300 leading-7">
                Building server-side applications, APIs, and database-driven
                systems.
              </p>
            </div>

            {/* Cloud */}
            <div className="rounded-xl border border-[#70E7D5]/30 bg-[#192A3A] p-6 text-center transition duration-300 hover:-translate-y-2 hover:border-[#D868E8]">
              <h3 className="mb-3 text-xl font-bold text-[#70E7D5]">
                Cloud Computing
              </h3>
              <p className="text-gray-300 leading-7">
                Exploring cloud infrastructure, hosting, and application
                deployment.
              </p>
            </div>

            {/* DevOps */}
            <div className="rounded-xl border border-[#70E7D5]/30 bg-[#192A3A] p-6 text-center transition duration-300 hover:-translate-y-2 hover:border-[#D868E8]">
              <h3 className="mb-3 text-xl font-bold text-[#70E7D5]">DevOps</h3>
              <p className="text-gray-300 leading-7">
                Exploring automation, development workflows, and software
                delivery.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Experience;
