function Services() {
  const services = [
    {
      small: "Office of multiple interest content",
      title: "Collaborative & partnership",
    },
    {
      small: "The hanger US Air force digital experimental",
      title: "We talk about our weight",
    },
    {
      small: "Delta faucet content, social, digital",
      title: "Piloting digital confidence",
    },
  ];

  return (
    <>
      <section className="pt-10 px-4 md:px-8">
        <h2 className=" hero-title max-w-5xl mx-auto text-[2.5rem] md:text-[5rem] leading-none">
          What we{" "}
          <span className="bg-[#DDEDDD] rounded-full px-2 md:px-4">can</span>{" "}
          <br />
          offer you!
        </h2>

        <div className="max-w-6xl mx-auto px-6 py-10 md:px-8 md:py-20">
          {services.map((service, index) => (
            <div
              key={index}
              className=" border-b border-gray-300
              py-6 md:py-8 flex flex-col gap-4
              md:grid md:grid-cols-[180px_1fr_60px]
              md:items-center"
            >
              <p className="text-sm text-gray-600 md:max-w-37.5">
                {service.small}
              </p>

              <h3 className=" hero-title text-2xl md:text-4xl font-light md:text-center">
                {service.title}
              </h3>

              <div className="text-2xl md:text-3xl md:text-center">→</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Services;
