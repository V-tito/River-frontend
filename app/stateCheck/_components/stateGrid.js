import styles from './stateGrid.module.css';
export default function StateGrid({ children }) {
	return <div className={styles.stateGrid}>{children}</div>;
}
