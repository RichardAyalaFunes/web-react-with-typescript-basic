import { useState } from 'react';

type InputProps = {
    value: string;
    handleChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Input = (props: InputProps) => {
    const [inputValue, setInputValue] = useState<string>(props.value);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(event.target.value);
        if (props.handleChange) {
            props.handleChange(event);
        }
    }

    return (
        <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
        />
    );
}