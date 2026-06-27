import Link from "next/link";
import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-black text-white">

      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 lg:grid-cols-4 gap-10">

        <div>

          <h2 className="text-3xl font-bold">
            FitNova
          </h2>

          <p className="text-gray-400 mt-5">
            Premium Fitness & Gym Management Platform.
          </p>

        </div>

        <div>

          <h3 className="font-bold mb-5">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3">

            <Link href="/">Home</Link>

            <Link href="/classes">Classes</Link>

            <Link href="/forum">Forum</Link>

          </div>

        </div>

        <div>

          <h3 className="font-bold mb-5">
            Contact
          </h3>

          <p>Email: support@fitnova.com</p>

          <p className="mt-2">
            Phone: +880 1700-000000
          </p>

        </div>

        <div>

          <h3 className="font-bold mb-5">
            Follow Us
          </h3>

          <div className="flex gap-5 text-2xl">

            <FaFacebook />

            <FaInstagram />

            <FaXTwitter />

            <FaYoutube />

          </div>

        </div>

      </div>

      <div className="border-t border-gray-800 py-6 text-center text-gray-500">

        © 2026 FitNova. All Rights Reserved.

      </div>

    </footer>
  );
}