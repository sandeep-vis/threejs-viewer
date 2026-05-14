const Button = ({
  text,
  onClick,
  type = "button",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className="
      w-full
      bg-cyan-500
      hover:bg-cyan-600
      transition-all
      py-4
      rounded-2xl
      font-bold
      "
    >
      {text}
    </button>
  )
}

export default Button