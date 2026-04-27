
const COLORS = ["red", "green", "blue", "yellow", "pink", "gray", "orange"];

interface ColorPickerProps {
    value: string;
    onChange: (value: string) => void;
}

const ColorPicker: React.FC<ColorPickerProps> = ({ value, onChange }) => {
    return (
        <div className="flex items-center gap-2">
            {COLORS.map((color) => (
                <label 
                    htmlFor={color}
                    key={color} 
                    className="cursor-pointer"
                >
                    <input 
                        id={color} // must have an id
                        type="radio"
                        name="color"
                        value={color}
                        checked={value === color}
                        onChange={() => onChange(color)} // 👈 cleaner
                        className="sr-only"
                    />
                    <span
                        className={`block w-6 h-6 rounded-full border-2 transition ${
                        value === color
                            ? "border-white scale-110"
                            : "border-transparent"
                        }`}
                        style={{ backgroundColor: color }}
                    />
                </label>
            ))}
        </div>
    )
}

export default ColorPicker
