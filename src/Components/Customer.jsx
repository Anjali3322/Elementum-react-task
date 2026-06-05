import p1 from "../assets/image-1.png";
import p2 from "../assets/image-2.png";
import p3 from "../assets/image-3.png";
import p4 from "../assets/image-4.png";

function Customer() {
  return (
    <section className="hero-title relative py-32 overflow-hidden">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-light leading-tight">
          <span className="bg-[#DDEDDD] rounded-full px-2 md:px-4">What</span>{" "}
          our customer
          <br />
          says About Us
        </h2>
      </div>
      <img
        src={p1}
        alt=""
        className="hidden lg:block absolute left-[4%] top-30
        w-12 h-12 rounded-full object-cover"
      />

      <img
        src={p2}
        alt=""
        className="hidden lg:block absolute left-[10%] top-50
        w-28 h-28 rounded-full object-cover"
      />

      <img
        src={p3}
        alt=""
        className="hidden lg:block absolute left-[4%] bottom-20
        w-14 h-14 rounded-full object-cover"
      />

      <img
        src={p4}
        alt=""
        className="hidden lg:block absolute right-[8%] top-30
        w-16 h-16 rounded-full object-cover"
      />

      <img
        src={p1}
        alt=""
        className="hidden lg:block absolute right-[16%] top-45
        w-14 h-14 rounded-full object-cover"
      />

      <img
        src={p2}
        alt=""
        className=" hidden lg:block  absolute
    right-[5%] bottom-12.5
    w-36 h-36 rounded-full object-cover"
      />

      <div
        className="
    w-[90%]
    max-w-xl
    mx-auto
    bg-[#eef2ec]
    rounded-[30px]
    px-6 md:px-10
    py-8 md:py-10
    text-center
    relative
  "
      >
        <span className="absolute left-2 -top-2 text-6xl md:text-9xl text-gray-300">
          “
        </span>

        <p className="text-gray-700 leading-6 md:leading-8 text-sm md:text-base">
          Elementum delivered the site with inthe timeline as they requested.
          Inthe end, the client found a 50% increase in traffic with in days
          since its launch. They also had an impressive ability to use
          technologies that the company hasn`t used, which have also proved to
          be easy to use and reliable
        </p>

        <span className="absolute right-0 -bottom-4 md:-bottom-8 text-6xl md:text-9xl text-gray-300">
          ”
        </span>
      </div>
    </section>
  );
}

export default Customer;
