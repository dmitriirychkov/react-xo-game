import { FieldLayout } from '../FieldLayout/FieldLayout';
import styles from './Field.module.css';

export const Field = ({ field, onCellClick }) => {
    return (
        <div className={styles.fieldContainer}>
            <FieldLayout field={field} onCellClick={onCellClick} />
        </div>
    );
};