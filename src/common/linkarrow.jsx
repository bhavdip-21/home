import Link from "next/link";
export default function LinkArrow({ name }) {
  return (
    <Link
      href="/contactus"
      className=" bg-primary text-white px-6 lg:px-8 py-2 lg:py-4 mt-4 lg:mt-8 rounded-4xl inline-flex gap-2 text-sm lg:text-lg font-bold hover:bg-blue-700 transition duration-200"
    >
      <span>{name}</span>
      <img
        src="/arrow.svg"
        alt="arrow image"
        className="translate-y-1.5 lg:translate-y-0.5 size-2.5 lg:size-auto"
      />
    </Link>
  );
}
