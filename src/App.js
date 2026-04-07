import { increment, decrement, reset, update } from "./feature/counter-slice";
import { useAppDispatch, useAppSelector } from "./redux/hook";

export default function App() {

  const count = useAppSelector((state) => state.counter);
  const countDispatch = useAppDispatch();

  const user = useAppSelector(state => state.user);
  const userDispatch = useAppDispatch();

  return (
    <div>

      <h1>ReactJS Redux Demo</h1>

      Value: <b>{count}</b>
      <button onClick={() => countDispatch(increment())}>Increase</button>
      <button onClick={() => countDispatch(decrement())}>Decrease</button>
      <button onClick={() => countDispatch(reset())}>Reset</button>

      <br/><br/>

      <input type="text"
        value={user}
        onChange={(e) => userDispatch(update(e.target.value))}
      />
      <br/>
      Output: {user}

    </div>
  );
}