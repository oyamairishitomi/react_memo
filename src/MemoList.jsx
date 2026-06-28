import { useLogin } from "./LoginContext";

function MemoList({ memos, onSelect, onAdd }) {
  const { isLoggedIn } = useLogin();

  return (
    <div className="memo-list">
      <h2>一覧</h2>
      <ul>
        {memos.map((memo) => (
          <li key={memo.id}>
            <button onClick={() => onSelect(memo.id)}>
              {memo.content.split("\n")[0]}
            </button>
          </li>
        ))}
      </ul>
      {isLoggedIn && <button onClick={onAdd}>+</button>}
    </div>
  );
}

export default MemoList;
