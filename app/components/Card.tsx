import Date from "./Date"
import Description from "./Description"
import Title from "./Title"

type PropsCard = {
  color: string;
}

const Card = ({color}: PropsCard) => {
  return (
    <div>
        <Title color={color}></Title>
        <Description></Description>
        <Date></Date>
    </div>
  )
}

export default Card