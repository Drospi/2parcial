import Date from "./Date"
import Description from "./Description"
import Title from "./Title"

type PropsCard = {
  color: string;
}

const Card = ({color}: PropsCard) => {
  return (
    <div className="flex flex-col gap-5 items-center justify-center bg-white text-black w-120 rounded-lg">
        <Title color={color}></Title>
        <Description></Description>
        <Date></Date>
    </div>
  )
}

export default Card