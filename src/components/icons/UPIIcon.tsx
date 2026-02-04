export function UPIIcon(props: React.SVGProps<SVGSVGElement>) {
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
            <path d="M4 4h16v2.4A7.5 7.5 0 0 1 12.5 14H4" />
            <path d="M4 14v6h16v-2.5" />
            <path d="M11.5 4v10" />
            <path d="m9 10 2.5 4 2.5-4" />
            <path d="M18.5 10a2.5 2.5 0 1 1-5 0" />
        </svg>
    );
}
