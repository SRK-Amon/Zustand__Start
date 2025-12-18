import type { FC } from "react";
import { useCount } from "../store/use-counter-stro";



const Value: FC = () => {
  const count = useCount()


  return <h2>{count}</h2>;
};

export default Value;
