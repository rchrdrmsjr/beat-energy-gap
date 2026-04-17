import {
    forwardRef,
    InputHTMLAttributes,
    useEffect,
    useImperativeHandle,
    useRef,
    useState,
} from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default forwardRef(function BrutalTextInput(
    {
        type = 'text',
        className = '',
        isFocused = false,
        showPasswordToggle = false,
        ...props
    }: InputHTMLAttributes<HTMLInputElement> & { 
        isFocused?: boolean;
        showPasswordToggle?: boolean;
    },
    ref,
) {
    const localRef = useRef<HTMLInputElement>(null);
    const [showPassword, setShowPassword] = useState(false);
    const [isFocusedState, setIsFocusedState] = useState(false);

    useImperativeHandle(ref, () => ({
        focus: () => localRef.current?.focus(),
    }));

    useEffect(() => {
        if (isFocused) {
            localRef.current?.focus();
        }
    }, [isFocused]);

    const inputType = showPasswordToggle && showPassword ? 'text' : type;

    return (
        <div className="relative">
            <input
                {...props}
                type={inputType}
                className={
                    `w-full border-4 border-black rounded-none px-4 py-3 text-base font-bold bg-white text-black shadow-brutal transition-all duration-100 focus:outline-none focus:shadow-brutal-lg focus:translate-x-[-2px] focus:translate-y-[-2px] placeholder:text-gray-500 placeholder:font-normal disabled:opacity-50 disabled:cursor-not-allowed ${
                        isFocusedState ? 'shadow-brutal-lg translate-x-[-2px] translate-y-[-2px]' : ''
                    } ${showPasswordToggle ? 'pr-12' : ''} ` + className
                }
                ref={localRef}
                onFocus={(e) => {
                    setIsFocusedState(true);
                    props.onFocus?.(e);
                }}
                onBlur={(e) => {
                    setIsFocusedState(false);
                    props.onBlur?.(e);
                }}
            />
            {showPasswordToggle && type === 'password' && (
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-brutal-yellow transition-colors border-2 border-black rounded-none"
                    tabIndex={-1}
                >
                    {showPassword ? (
                        <EyeOff className="h-5 w-5 text-black" />
                    ) : (
                        <Eye className="h-5 w-5 text-black" />
                    )}
                </button>
            )}
        </div>
    );
});
