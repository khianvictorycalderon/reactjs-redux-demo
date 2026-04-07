import { useAppSelector } from "./redux/hook";

export default function App() {

  const count = useAppSelector((state) => state.counter);
  const dispatch = useAppSelector();

  return (
    <div>
      
    </div>
  );
}