import Link from "next/link";
import nextImage from "@/public/nextjs-icon.png";
import Image from "next/image";

export default function Dashboard() {
  return (
    <div>
      <div>
        Dashboard
      </div>
      <Link href={"/"} className='underline'>
        Go to Home
      </Link>
    <div className='p-8'>
      <Image
      src={nextImage}
      alt="Next.js Logo"
      width={300}
      height={300}
      className="w-full rounded-lg border border-gray-200 dark:border-gray-700"
    />
    </div>
  </div>
  );
}