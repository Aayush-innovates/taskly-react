import styles from "./footer.module.css";
export default function Footer({ completed, total }) {
  return (
    <div className={styles.footer}>
      <h1>Completed Todos : {completed}</h1>
      <h1>Total Todos : {total}</h1>
    </div>
  );
}
