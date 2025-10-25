import styles from './InformationLayout.module.css';

export const InformationLayout = ({ isDraw, isGameEnded, currentPlayer }) => {
    if (isDraw) {
        return <div className={`${styles.info} ${styles.draw}`}>Ничья!</div>;
    }

    if (isGameEnded) {
        return <div className={`${styles.info} ${styles.win}`}>Победа: {currentPlayer}!</div>;
    }

    return <div className={`${styles.info} ${styles.turn}`}>Ходит: {currentPlayer}</div>;
};