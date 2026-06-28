import { useLogin } from "./LoginContext";
import { useState } from "react";

function MemoEditor({ memo, onUpdate, onDelete }) {
  const [content, setContent] = useState(memo.content);
  const { isLoggedIn } = useLogin();

  return (
    <div className="memo-editor">
      <h2>編集</h2>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={10}
        cols={40}
      />
      <div>
        {isLoggedIn && (
          <button onClick={() => onUpdate(memo.id, content)}>更新</button>
        )}
        {isLoggedIn && <button onClick={() => onDelete(memo.id)}>削除</button>}
      </div>
    </div>
  );
}

export default MemoEditor;
