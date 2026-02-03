export function BeverageIcon(props: React.SVGProps<SVGSVGElement>) {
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
            <path d="M12 12c0-2.209-1.791-4-4-4s-4 1.791-4 4 1.791 4 4 4 4-1.791 4-4z" />
            <path d="M14 8h4" />
            <path d="M14 12h6" />
            <path d="M14 16h4" />
            <path d="M12 20v-4" />
            <path d="M12 8V4" />
            <path d="M8 20v-4" />
            <path d="M8 8V4" />
            <path d="M4 20v-4" />
            <path d="M4 8V4" />
        </svg>
    );
}