import type { Service } from "../types/Services";

import {
    Monitor,
    Search,
    Megaphone,
    Gauge,
} from "lucide-react";

export const services: Service[] = [
    {
        title: "Business Design",
        description: "Crafting visually appealing and user-friendly websites that reflect your brand identity.",
        icon: Monitor,
    },
    {
        title: "Solutions SEO",
        description: "Optimizing your website to rank higher in search engine results and attract more organic traffic.",
        icon: Search,
    },
    {
        title: "Digital Marketing",
        description: "Promoting your business through targeted online campaigns to reach your ideal audience.",
        icon: Megaphone,
    },
    {
        title: "Performance Optimization",
        description: "Enhancing website speed, responsiveness, and overall performance to provide a seamless user experience.",
        icon: Gauge,
    },
];