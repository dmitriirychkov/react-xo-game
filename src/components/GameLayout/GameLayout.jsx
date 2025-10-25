import { Information } from '../Information/Information';
import { Field } from '../Field/Field';
import styles from './GameLayout.module.css';

export const GameLayout = ({ field, isDraw, isGameEnded, currentPlayer, onCellClick, onRestart }) => {
    return (
        <div className={styles.gameLayout}>
            <h1 className={styles.title}>Крестики-Нолики</h1>

            <Information
                isDraw={isDraw}
                isGameEnded={isGameEnded}
                currentPlayer={currentPlayer}
            />

            <Field field={field} onCellClick={onCellClick} />

            <button onClick={onRestart} className={styles.restartButton}>
                Начать заново
            </button>
        </div>
    );
};