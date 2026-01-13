import {useState} from "react";

export default function Player({initialName, symbol, isActive, onChangeName}) {

    const [playerName, setPlayerName] = useState(initialName);
    const [isEditing, setIsEditing] = useState(false);

    //function that handles the edit of player names
    function handleEditClick() {
        // setIsEditing(!isEditing); => schedules a state update to true
        setIsEditing(editing => !editing); // this will automatically be called by React
        // and will recieve the guaranteed latest state value
        if (isEditing) {
            onChangeName(symbol, playerName);
        }
    }

    //function that equals the player name to the name inserted on input
    function handleChange(event) {
        setPlayerName(event.target.value);
    }

    let editablePlayerName = <span className='player-name'>{playerName}</span>;
    //let btnCaption = 'Edit'

    if(isEditing) {
        editablePlayerName = <input type="text" required value={playerName} onChange={handleChange} /> ;
    }

    return (
        <li className={isActive ? 'active' : undefined}>
            <span className='player'>
                {editablePlayerName}
                <span className='player-symbol'>{symbol}</span>
            </span>
            <button onClick={handleEditClick}>
                {isEditing ? 'Save' : 'Edit'}
            </button>
        </li>
    )
}
