import vector from "../assets/vector2.png"

function NewsLetter() {
  return (
    <section className="relative bg-[#D7EEDD] py-24 overflow-hidden">
      <img src={vector} alt="" className="w-25 absolute left-150 top-0" />
      <img src={vector} alt="" className="w-25 absolute left-135 top-0" />

      <div
        className="hidden lg:block absolute right-10 top-30 w-16
    h-30 rotate-[-130deg] bg-[#8E4CF4] rounded-r-full"
      />

      <div className="max-w-4xl mx-auto text-center px-6">
        <h2
          className="
            text-5xl
            md:text-7xl
            font-light
            leading-none
          "
        >
          Subscribe to
          <br />
          our newsletter
        </h2>

        <p className="mt-6 text-gray-600">
          To make your stay special and even more memorable
        </p>

        <button
          className="
            mt-8
            bg-black
            text-white
            px-8
            py-3
            rounded-full
            hover:scale-105
            transition
          "
        >
          Subscribe Now
        </button>
      </div>
    </section>
  );
}

export default NewsLetter;
