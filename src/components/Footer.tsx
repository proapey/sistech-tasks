import { BiLogoInstagramAlt } from "react-icons/bi";
import { IoLogoTwitter } from "react-icons/io";
import { RiWhatsappFill } from "react-icons/ri";

export default function Footer() {
  return (
    <footer className="bg-pink-400 text-white py-5">
      <div className="flex justify-center gap-4 text-3xl text-white">
        <BiLogoInstagramAlt />
        <IoLogoTwitter />
        <RiWhatsappFill />
      </div>

      <p className="text-center mt-1">
        Made with Love by Proapey Leak Sam
      </p>
    </footer>
  );
}