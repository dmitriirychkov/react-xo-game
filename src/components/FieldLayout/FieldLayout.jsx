import styles from './FieldLayout.module.css';

export const FieldLayout = ({ field, onCellClick }) => {
    const handleClick = (index, event) => {
        event.currentTarget.blur(); // Убираем фокус после клика
        onCellClick(index);
    };

    return (
        <div className={styles.field}>
            {field.map((cell, index) => (
                <button
                    key={index}
                    onClick={(e) => handleClick(index, e)}
                    className={styles.cell}
                    disabled={cell !== ''}
                >
                    {cell === 'X' && <span className={styles.cellX}>🤞</span>}
                    {cell === '0' && <span className={styles.cellO}>🙃</span>}
                </button>
            ))}
        </div>
    );
};