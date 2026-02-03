export function EntranceIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M18 15l-6-6-6 6" />
            <path d="M12 21V9" />
            <path d="M4 21h16" />
            <path d="M3 11l9-9 9 9" />
        </svg>
    );
}