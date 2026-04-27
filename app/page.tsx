
import Card from "./components/Card";

export default function Home() {
  return (
    <div className="mt-10 ml-4 gap-20 flex flex-wrap flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Card color="bg-red-700"></Card>
      <Card color="bg-purple-700"></Card>
      <Card color="bg-gray-700"></Card>
    </div>
  );
}
