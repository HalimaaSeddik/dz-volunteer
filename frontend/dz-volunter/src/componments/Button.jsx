

function Button({bgcolor, text, width, height, onClick, disabled = false}){
    return(
        <button 
            onClick={disabled ? undefined : onClick} 
            disabled={disabled}
            className={`${bgcolor} ${width} ${height} rounded-xl text-center text-xl text-black ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
            {text}
        </button>
    );
}

export default Button;