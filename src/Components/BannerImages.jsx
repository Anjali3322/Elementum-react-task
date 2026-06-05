import person1 from "../assets/image-1.png";
import person2 from "../assets/image-2.png";
import person3 from "../assets/image-3.png";
import person4 from "../assets/image-4.png";

function BannerImages() {
  return (
    <section className="relative h-55 md:h-87.5 mt-6">
      <img
        src={person1}
        alt=""
        className="absolute left-[2%] top-27.5 w-14 h-14 md:w-28 md:h-28 rounded-full"
      />

      <img
        src={person2}
        alt=""
        className="absolute left-[12%] top-25 w-14 h-14 md:w-28 md:h-28 rounded-full"
      />

      <img
        src={person3}
        alt=""
        className=" absolute left-[28%] top-10 w-16 h-16 md:w-28 md:h-28 rounded-full"
      />

      <img
        src={person4}
        alt=""
        className=" absolute left-[42%] top-30 w-16 h-16 md:w-28 md:h-28 rounded-full"
      />

      <img
        src={person1}
        alt=""
        className=" absolute left-[55%] top-15 w-16 h-16 md:w-28 md:h-28 rounded-full"
      />

      <img
        src={person2}
        alt=""
        className=" absolute left-[67%] top-25 w-16 h-16 md:w-28 md:h-28 rounded-full"
      />

      <img
        src={person3}
        alt=""
        className="absolute right-[2%] top-30 w-16 h-16 md:w-28 md:h-28 rounded-full"
      />

      <img
        src={person4}
        alt=""
        className=" absolute right-[12%] top-10 w-16 h-16 md:w-28 md:h-28 rounded-full"
      />
    </section>
  );
}

export default BannerImages;
