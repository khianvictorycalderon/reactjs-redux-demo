import { increment, decrement, reset } from "./feature/counter-slice";
import { useAppDispatch, useAppSelector } from "./redux/hook";

export default function App() {

  const count = useAppSelector((state) => state.counter);
  const dispatch = useAppDispatch();

  return (
    <div>
      <h1>ReactJS Redux Demo</h1>
      Value: <b>{count}</b>
      <button onClick={() => dispatch(increment())}>Increase</button>
      <button onClick={() => dispatch(decrement())}>Decrease</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  );
}