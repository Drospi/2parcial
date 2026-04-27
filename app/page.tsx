import Title from "./components/Title";
import Description from "./components/Description";
import Date from "./components/Date";
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Title color="red"></Title>
      <Description></Description>
      <Date></Date>
    </div>
  );
}
