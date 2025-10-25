import { InformationLayout } from '../InformationLayout/InformationLayout';
import styles from './Information.module.css';

export const Information = ({ isDraw, isGameEnded, currentPlayer }) => {
    return (
        <div className={styles.informationContainer}>
            <InformationLayout
                isDraw={isDraw}
                isGameEnded={isGameEnded}
                currentPlayer={currentPlayer}
            />
        </div>
    );
};