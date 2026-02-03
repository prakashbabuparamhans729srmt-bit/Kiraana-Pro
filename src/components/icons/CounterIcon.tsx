export function CounterIcon(props: React.SVGProps<SVGSVGElement>) {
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
            <path d="M2 7h20" />
            <path d="M2 12h20" />
            <path d="M2 17h20" />
            <path d="M4 7v10" />
            <path d="M20 7v10" />
        </svg>
    );
}