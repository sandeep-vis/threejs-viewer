const Input = ({
  type,
  placeholder,
  value,
  onChange,
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="
      w-full
      p-4
      rounded-2xl
      bg-slate-800
      outline-none
      border
      border-slate-700
      focus:border-cyan-500
      "
    />
  )
}

export default Input