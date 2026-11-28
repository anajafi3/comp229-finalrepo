function Services() {
  const servicesList = [
    {
      title: "Web Design",
      image: "/assets/images/service1.jpg",
    },
    {
      title: "Data Management",
      image: "/assets/images/service2.jpg",
    },
    {
      title: "Linux Administration",
      image: "/assets/images/service3.jpg",
    },
  ];

  return (
    <section className="services">
      <h1>Services</h1>
      {servicesList.map((service, index) => (
        <div className="service" key={index}>
          <img src={service.image} alt={service.title} />
          <h2>{service.title}</h2>
        </div>
      ))}
    </section>
  );
}

export default Services;
