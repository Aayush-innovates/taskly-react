import Todoitem from "./Todoitem";
import style from "./todolist.module.css";

export default function ({ todos, settodos }) {
  const sortedTodos = todos.slice().sort((a, b) => {
    return Number(a.done) - Number(b.done);
  });
  return (
    <div className={style.todolist}>
      {sortedTodos.map((item) => {
        return (
          <Todoitem
            key={item.name}
            item={item}
            todos={todos}
            settodos={settodos}
          />
        );
      })}
    </div>
  );
}
