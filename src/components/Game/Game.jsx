import { useState } from 'react';
import { GameLayout } from '../GameLayout/GameLayout';

const WIN_PATTERNS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

const Game = () => {
    const [currentPlayer, setCurrentPlayer] = useState('X');
    const [isGameEnded, setIsGameEnded] = useState(false);
    const [isDraw, setIsDraw] = useState(false);
    const [field, setField] = useState(['', '', '', '', '', '', '', '', '']);

    const checkWinner = (currentField) => {
        return WIN_PATTERNS.some(pattern => {
            const [a, b, c] = pattern;
            return currentField[a] !== '' &&
                currentField[a] === currentField[b] &&
                currentField[a] === currentField[c];
        });
    };

    const handleCellClick = (index) => {
        if (field[index] !== '' || isGameEnded) return;

        const newField = [...field];
        newField[index] = currentPlayer;
        setField(newField);

        if (checkWinner(newField)) {
            setIsGameEnded(true);
            return;
        }

        if (newField.every(cell => cell !== '')) {
            setIsDraw(true);
            return;
        }

        setCurrentPlayer(currentPlayer === 'X' ? '0' : 'X');
    };

    const handleRestart = () => {
        setCurrentPlayer('X');
        setIsGameEnded(false);
        setIsDraw(false);
        setField(['', '', '', '', '', '', '', '', '']);
    };

    return (
        <GameLayout
            field={field}
            isDraw={isDraw}
            isGameEnded={isGameEnded}
            currentPlayer={currentPlayer}
            onCellClick={handleCellClick}
            onRestart={handleRestart}
        />
    );
};

export default Game;