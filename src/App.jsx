import { useState, useEffect } from "react";
import MemoList from "./MemoList";
import MemoEditor from "./MemoEditor";
import "./App.css";
import LoginButton from "./LoginButton";

function App() {
  const [memos, setMemos] = useState(() => {
    const saved = localStorage.getItem("memos");
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, content: "memo1\nmemo1 contents" },
          { id: 2, content: "memo2\nmemo2 contents" },
        ];
  });
  const [selectedId, setSelectedId] = useState(null);

  const selectedMemo = memos.find((memo) => memo.id === selectedId);

  const handleUpdate = (id, content) => {
    setMemos(
      memos.map((memo) => (memo.id === id ? { ...memo, content } : memo)),
    );
  };

  const handleDelete = (id) => {
    setMemos(memos.filter((memo) => memo.id !== id));
    setSelectedId(null);
  };

  const handleAdd = () => {
    const newId =
      memos.length > 0 ? Math.max(...memos.map((memo) => memo.id)) + 1 : 1;
    const newMemo = { id: newId, content: "新規メモ" };
    setMemos([...memos, newMemo]);
    setSelectedId(newId);
  };

  useEffect(() => {
    localStorage.setItem("memos", JSON.stringify(memos));
  }, [memos]);

  return (
    <div className="app">
      <div className="login-area">
        <LoginButton />
      </div>
      <div className="content">
        <MemoList memos={memos} onSelect={setSelectedId} onAdd={handleAdd} />
        {selectedMemo && (
          // key=selectedMemo.id によりメモ切り替え時にMemoEditorを再マウントし、
          // 前のメモのcontentを引き継がず新しいメモのcontentで編集状態をリセットする
          <MemoEditor
            key={selectedMemo.id}
            memo={selectedMemo}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  );
}

export default App;
