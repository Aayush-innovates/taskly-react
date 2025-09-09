import styles from "./todoitem.module.css";

export default function TodoItem({ item, todos, settodos }) {
  function handleDelete() {
    console.log("delete button clicked for item " + item);
    settodos(
      todos.filter((todo) => {
        return todo !== item;
      })
    );
  }
  function hanldeClick(name) {
    settodos(
      todos.map((todo) => {
        return todo.name === name ? { ...todo, done: !todo.done } : todo;
      })
    );
    console.log(todos);
  }
  const className = item.done ? styles.completed : "";
  return (
    <div className={styles.item}>
      <div className={styles.itemName}>
        <span
          className={className}
          onClick={() => {
            hanldeClick(item.name);
          }}
        >
          {item.name}
        </span>
        <span>
          <button
            onClick={() => {
              handleDelete(item.name);
            }}
            className={styles.deleteButton}
          >
            X
          </button>
        </span>
      </div>
      <hr className={styles.line} />
    </div>
  );
}
