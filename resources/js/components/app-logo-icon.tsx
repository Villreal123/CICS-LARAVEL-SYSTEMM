
import type { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGSVGElement>) {
    return (
        <svg
            {...props}
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <rect width="40" height="40" rx="8" fill="currentColor" />
            <text
                x="20"
                y="26"
                textAnchor="middle"
                fontSize="18"
                fontWeight="bold"
                fill="white"
            >
                C
            </text>
        </svg>
    );
}

