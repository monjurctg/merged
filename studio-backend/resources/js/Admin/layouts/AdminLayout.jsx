import { Link, usePage, router } from '@inertiajs/react';
import { useState } from 'react';
import {
    LayoutDashboard,
    Briefcase,
    Settings,
    Users,
    MessageSquare,
    FileText,
    Menu,
    X,
    Sun,
    Moon,
    LogOut,
    ChevronDown,
    Home,
    Calendar
} from 'lucide-react';
import { useAuthStore } from '../../stores/useAuthStore';
import { useAdminStore } from '../../stores/useAdminStore';
import { Button } from '../../components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu';
import { cn } from '../../lib/utils';

export default function AdminLayout({ children }) {
    const { auth } = usePage().props;
    const { setUser } = useAuthStore();
    const { sidebarCollapsed, theme, toggleSidebar, toggleTheme } = useAdminStore();

    // Set user in Zustand store on mount
    useState(() => {
        if (auth?.user) {
            setUser(auth.user);
        }
    });

    const navigation = [
        { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
        { name: 'Projects', href: '/admin/projects', icon: Briefcase },
        { name: 'Services', href: '/admin/services', icon: Settings },
        { name: 'Team', href: '/admin/team', icon: Users },
        { name: 'Testimonials', href: '/admin/testimonials', icon: MessageSquare },
        { name: 'Blog', href: '/admin/blog', icon: FileText },
        { name: 'Contacts', href: '/admin/contacts', icon: MessageSquare },
        { name: 'Bookings', href: '/admin/bookings', icon: Calendar },
    ];

    const handleLogout = () => {
        if (confirm('Are you sure you want to logout?')) {
            router.post('/admin/logout');
        }
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed left-0 top-0 z-40 h-screen transition-all duration-300 bg-card border-r",
                    sidebarCollapsed ? "w-16" : "w-64"
                )}
            >
                {/* Logo */}
                <div className="flex h-16 items-center justify-between px-4 border-b">
                    {!sidebarCollapsed && (
                        <Link href="/admin/dashboard" className="flex items-center gap-2">
                            <Home className="h-6 w-6 text-primary" />
                            <span className="font-semibold text-lg">Admin Panel</span>
                        </Link>
                    )}
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleSidebar}
                        className={cn(sidebarCollapsed && "mx-auto")}
                    >
                        {sidebarCollapsed ? <Menu className="h-5 w-5" /> : <X className="h-5 w-5" />}
                    </Button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1 px-2 py-4">
                    {navigation.map((item) => {
                        const Icon = item.icon;
                        const isActive = window.location.pathname.startsWith(item.href);

                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-primary text-primary-foreground"
                                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                )}
                            >
                                <Icon className="h-5 w-5 flex-shrink-0" />
                                {!sidebarCollapsed && <span>{item.name}</span>}
                            </Link>
                        );
                    })}
                </nav>
            </aside>

            {/* Main Content */}
            <div
                className={cn(
                    "transition-all duration-300",
                    sidebarCollapsed ? "ml-16" : "ml-64"
                )}
            >
                {/* Header */}
                <header className="sticky top-0 z-30 h-16 border-b bg-card">
                    <div className="flex h-full items-center justify-between px-6">
                        {/* Page Title */}
                        <div>
                            <h1 className="text-2xl font-semibold">
                                {navigation.find(item => window.location.pathname.startsWith(item.href))?.name || 'Admin'}
                            </h1>
                        </div>

                        {/* Right Side Actions */}
                        <div className="flex items-center gap-4">
                            {/* Theme Toggle */}
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={toggleTheme}
                            >
                                {theme === 'dark' ? (
                                    <Sun className="h-5 w-5" />
                                ) : (
                                    <Moon className="h-5 w-5" />
                                )}
                            </Button>

                            {/* User Menu */}
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="flex items-center gap-2">
                                        <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold">
                                            {auth?.user?.name?.charAt(0).toUpperCase() || 'A'}
                                        </div>
                                        <span className="hidden md:block">{auth?.user?.name || 'Admin'}</span>
                                        <ChevronDown className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-56">
                                    <DropdownMenuLabel>
                                        <div className="flex flex-col space-y-1">
                                            <p className="text-sm font-medium">{auth?.user?.name || 'Admin'}</p>
                                            <p className="text-xs text-muted-foreground">{auth?.user?.email}</p>
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={handleLogout}>
                                        <LogOut className="mr-2 h-4 w-4" />
                                        <span>Logout</span>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
