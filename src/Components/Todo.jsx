import { useState } from "react";
import Form from "./Form";
import Todolist from "./Todolist";
import Footer from "./Footer";

export default function Todo() {
  const [todos, settodos] = useState([]);
  const completed = todos.filter((todo) => {
    return todo.done;
  }).length;
  const total = todos.length;

  return (
    <>
      <Form todos={todos} settodos={settodos} />
      <Todolist todos={todos} settodos={settodos} />
      <Footer completed={completed} total={total} />
    </>
  );
}
