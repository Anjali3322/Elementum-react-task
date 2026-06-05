import meeting1 from "../assets/progress-1.png";
import meeting2 from "../assets/progress-2.png";
import blurImage from "../assets/blurred.png";
import vector from "../assets/vector-lines.png";
import curveLong from "../assets/curve-long.png";

function ProgressSection() {
  return (
    <section className="relative overflow-hidden py-20">
      <img
        src={blurImage}
        alt=""
        className="absolute top-0 left-1/2 -translate-x-1/2 w-40 md:w-72 opacity-70 pointer-events-none"
      />

      <img
        src={vector}
        alt=""
        className="absolute
          top-33 left-10 w-20 md:w-52
          pointer-events-none -z-1 "
      />

      <img
        src={curveLong}
        alt=""
        className=" hidden lg:block
          absolute top-80
          left-1/2 -translate-x-1/2
          w-250 pointer-events-none -z-1 "
      />

      <div
        className="
          max-w-7xl  mx-auto
          px-6 md:px-12
          grid lg:grid-cols-2
          gap-10 items-center "
      >
        <div className="order-2 lg:order-1">
          <h3
            className="
              hero-title text-[2rem] sm:text-[2.5rem]
              md:text-[3.5rem] lg:text-[4.5rem]
              leading-[0.95] "
          >
            Tomorrow should
            <br />
            be better than
            <span className="bg-[#DDEDDD] rounded-full px-2 md:px-4 ml-2">
              today
            </span>
          </h3>

          <p className="mt-6 text-gray-600 max-w-md text-sm md:text-base">
            We are a team of strategists, designers communicators, researchers.
            Together, we believe that progress only happens when you refuse to
            play things safe.
          </p>

          <button className="mt-8 flex items-center gap-5 text-sm font-medium">
            Read more
            <span className="w-16 h-px bg-black"></span>
          </button>
        </div>

        <div className="relative flex justify-center order-1 lg:order-2">
          <div
            className="
              absolute top-8
              right-4 md:right-10
              w-14 h-14 md:w-20 md:h-20
              bg-[#FF7373] rotate-12 "
          />

          <img
            src={meeting1}
            alt=""
            className=" relative z-10
              w-55 h-55 md:w-[320px]
              md:h-80 lg:w-95 lg:h-95
              rounded-full object-cover"
          />
        </div>
      </div>

      <div
        className="
          max-w-7xl mx-auto
          px-6 md:px-12
          mt-16 md:mt-24
          grid lg:grid-cols-2
          gap-10 items-center "
      >
        <div className="relative flex justify-center">
          <div
            className="
              absolute left-0
              top-8 w-14 h-14 md:w-20
              md:h-20 bg-[#FF7373]"
            style={{
              clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
            }}
          />

          <img
            src={meeting2}
            alt=""
            className=" relative z-10 w-55
              h-[55 md:w-[320px]
              md:h-80 lg:w-95
              lg:h-95 rounded-full
              object-cover"
          />

          <div
            className=" absolute
              bottom-0 right-4
              w-16 h-16
              md:w-24 md:h-24
              bg-[#FF7373] "
            style={{
              clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
            }}
          />
        </div>

        <div>
          <h2
            className="
              hero-title
              text-[2rem] sm:text-[2.5rem]
              md:text-[3.5rem] lg:text-[4.5rem]
              leading-[0.95]"
          >
            <span className="bg-[#DDEDDD] rounded-full px-2 md:px-4">See</span>{" "}
            how we can
            <br />
            help you progress
          </h2>

          <p className="mt-6 text-gray-600 max-w-md text-sm md:text-base">
            We add a layer of fearless insights and action that allows change
            makers to accelerate their progress in areas such as brand, design,
            digital, comms and social research.
          </p>

          <button className="mt-8 flex items-center gap-5 text-sm font-medium">
            Read more
            <span className="w-16 h-px bg-black"></span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProgressSection;
