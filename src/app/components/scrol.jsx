import { FiChevronDown } from "react-icons/fi";

export default function ScrollIndicator() {
    return (
        <div>
            <button
                onClick={() =>
                    window.scrollTo({
                        top: window.innerHeight,
                        behavior: "smooth",
                    })
                }
                aria-label="Faire défiler vers le bas"
                className="bottom-8 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center text-white/80 transition hover:text-white"
            >
                <FiChevronDown className="animate-chevron-1 text-3xl drop-shadow-[0_0_8px_#60a5fa]" />
                <FiChevronDown className="-mt-4 animate-chevron-2 text-3xl drop-shadow-[0_0_8px_#60a5fa]" />
            </button>
        </div>
    );
}
