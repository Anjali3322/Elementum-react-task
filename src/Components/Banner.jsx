import vector from "../assets/Vector-lines.png";

function Banner() {
  return (
    <section className="relative overflow-hidden pt-10 px-4 md:px-8">
      <img
        src={vector}
        alt=""
        className=" absolute w-36 md:w-60 top-25
          left-1/2 -translate-x-1/2
          pointer-events-none -z-1"
      />

      <div
        className="hidden lg:block absolute right-10 top-30 w-16
    h-30 rotate-20 bg-[#8E4CF4] rounded-r-full"
      />

      <h1 className=" hero-title text-center max-w-5xl mx-auto text-[2.5rem] md:text-[5rem] leading-none">
        The thinkers and
        <br />
        doers were
        <span className="bg-[#FFC2EA] rounded-full px-2 md:px-4">changing</span>
        <br />
        the
        <span className="bg-[#DDEDDD] rounded-full px-2 md:px-4">status</span>
        Quo with
      </h1>

      <p className=" mt-6 text-gray-600 max-w-xl mx-auto text-xs md:text-base">
        We are a team of strategists, designers communicators, researchers.
        Together, we believe that progress only happens when you refuse to play
        things safe.
      </p>
    </section>
  );
}

export default Banner;
