"use client"

import { Menu } from 'lucide-react';
import { useState } from 'react';
import Sidebar from '../sidebar/sidebar';

export default function NavbarMenu() {
    const [isSidebar, setIsSidebar] = useState<boolean>(false);

    const menuToggle = () => {
        setIsSidebar(prev => !prev);
    }
    return (
        <div>
            {isSidebar && <Sidebar menuToggle={menuToggle}/>}
            <Menu onClick={menuToggle} className="w-6 h-6 cursor-pointer" />
        </div>
    )
};