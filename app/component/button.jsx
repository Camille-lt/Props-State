import Link from "next/link";

export default function Button({text, onClick}) {
    return (
        <button onClick={() => onClick()} className="btn text-black text-s bg-red-500 pt-1 pb-1 pl-5 pr-5 border-2 rounded-md cursor-pointer">
            {text}
        </button>
    )
}