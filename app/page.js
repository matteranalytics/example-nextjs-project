import Counter from "@/components/Counter";
import Link from "next/link";


export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-center">
        <Counter title='Counter1'/>
        <Counter title='Counter2'/>
        <Counter title='Counter3'/>
      </main>
      <Link href={"/dashboard"} className="underline">
        Go to Dashboard
      </Link>
    </div>
  );
}
