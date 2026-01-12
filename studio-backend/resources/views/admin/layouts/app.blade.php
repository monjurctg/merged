<!DOCTYPE html>
<html lang="en" class="h-full bg-gray-50">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Admin Panel - Luxe Design Studio')</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="h-full font-sans antialiased text-gray-900 dark:bg-gray-900 dark:text-gray-100">
    <!-- Sidebar -->
    <div id="sidebar" class="sidebar fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white shadow-xl transition-all duration-300 ease-in-out border-r border-gray-800">
        <div class="flex items-center h-16 px-6 border-b border-gray-800 bg-gray-900">
            <div class="flex items-center gap-3">
                <div class="flex items-center justify-center w-8 h-8 rounded-lg bg-amber-500 text-white shadow-lg shadow-amber-500/20">
                    <i class="fas fa-layer-group text-sm"></i>
                </div>
                <div class="logo-text overflow-hidden whitespace-nowrap">
                    <h1 class="text-lg font-bold tracking-tight text-white">Luxe Studio</h1>
                </div>
            </div>
        </div>

        <nav class="px-3 py-6 space-y-1">
            <a href="{{ route('admin.dashboard') }}" class="flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group {{ request()->routeIs('admin.dashboard') ? 'bg-amber-600 text-white shadow-md shadow-amber-600/20' : 'text-gray-400 hover:text-white hover:bg-gray-800' }}">
                <i class="fas fa-home w-5 text-center {{ request()->routeIs('admin.dashboard') ? 'text-white' : 'text-gray-500 group-hover:text-white' }} transition-colors"></i>
                <span class="ml-3 text-sm font-medium sidebar-text">Dashboard</span>
            </a>

            <div class="pt-4 pb-2">
                <p class="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider sidebar-text">Content</p>
            </div>

            <a href="{{ route('admin.projects.index') }}" class="flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group {{ request()->routeIs('admin.projects.*') ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800' }}">
                <i class="fas fa-project-diagram w-5 text-center {{ request()->routeIs('admin.projects.*') ? 'text-amber-500' : 'text-gray-500 group-hover:text-white' }} transition-colors"></i>
                <span class="ml-3 text-sm font-medium sidebar-text">Projects</span>
            </a>

            <a href="{{ route('admin.services.index') }}" class="flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group {{ request()->routeIs('admin.services.*') ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800' }}">
                <i class="fas fa-concierge-bell w-5 text-center {{ request()->routeIs('admin.services.*') ? 'text-amber-500' : 'text-gray-500 group-hover:text-white' }} transition-colors"></i>
                <span class="ml-3 text-sm font-medium sidebar-text">Services</span>
            </a>

            <a href="{{ route('admin.portfolios.index') }}" class="flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group {{ request()->routeIs('admin.portfolios.*') ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800' }}">
                <i class="fas fa-images w-5 text-center {{ request()->routeIs('admin.portfolios.*') ? 'text-amber-500' : 'text-gray-500 group-hover:text-white' }} transition-colors"></i>
                <span class="ml-3 text-sm font-medium sidebar-text">Portfolio</span>
            </a>

            <a href="{{ route('admin.testimonials.index') }}" class="flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group {{ request()->routeIs('admin.testimonials.*') ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800' }}">
                <i class="fas fa-star w-5 text-center {{ request()->routeIs('admin.testimonials.*') ? 'text-amber-500' : 'text-gray-500 group-hover:text-white' }} transition-colors"></i>
                <span class="ml-3 text-sm font-medium sidebar-text">Testimonials</span>
            </a>

            <a href="{{ route('admin.blogs.index') }}" class="flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group {{ request()->routeIs('admin.blogs.*') ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800' }}">
                <i class="fas fa-newspaper w-5 text-center {{ request()->routeIs('admin.blogs.*') ? 'text-amber-500' : 'text-gray-500 group-hover:text-white' }} transition-colors"></i>
                <span class="ml-3 text-sm font-medium sidebar-text">Blog</span>
            </a>

            <div class="pt-4 pb-2">
                <p class="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider sidebar-text">Management</p>
            </div>

            <a href="{{ route('admin.team-members.index') }}" class="flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group {{ request()->routeIs('admin.team-members.*') ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800' }}">
                <i class="fas fa-users w-5 text-center {{ request()->routeIs('admin.team-members.*') ? 'text-amber-500' : 'text-gray-500 group-hover:text-white' }} transition-colors"></i>
                <span class="ml-3 text-sm font-medium sidebar-text">Team</span>
            </a>

            <a href="{{ route('admin.users.index') }}" class="flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group {{ request()->routeIs('admin.users.*') ? 'bg-gray-800 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800' }}">
                <i class="fas fa-user-cog w-5 text-center {{ request()->routeIs('admin.users.*') ? 'text-amber-500' : 'text-gray-500 group-hover:text-white' }} transition-colors"></i>
                <span class="ml-3 text-sm font-medium sidebar-text">Users</span>
            </a>
        </nav>

        <div class="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800 bg-gray-900">
            <div class="flex items-center gap-3">
                <div class="flex items-center justify-center w-9 h-9 rounded-full bg-gray-800 border border-gray-700 text-amber-500 font-bold">
                    {{ substr(auth()->user()->name, 0, 1) }}
                </div>
                <div class="flex-1 min-w-0 user-info">
                    <p class="text-sm font-medium text-white truncate">{{ auth()->user()->name }}</p>
                    <p class="text-xs text-gray-500 truncate">Administrator</p>
                </div>
                <form method="POST" action="{{ route('admin.logout') }}">
                    @csrf
                    <button type="submit" class="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors" title="Logout">
                        <i class="fas fa-sign-out-alt"></i>
                    </button>
                </form>
            </div>
        </div>
    </div>

    <!-- Main Content -->
    <div id="main-content" class="ml-64 transition-all duration-300 min-h-screen flex flex-col">
        <!-- Header -->
        <header class="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 dark:bg-gray-900/80 dark:border-gray-800">
            <div class="flex items-center justify-between px-6 py-4">
                <div class="flex items-center gap-4">
                    <button id="toggle-sidebar" class="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-800">
                        <i class="fas fa-bars"></i>
                    </button>
                    <h1 class="text-xl font-semibold text-gray-900 dark:text-white">@yield('header', 'Dashboard')</h1>
                </div>

                <div class="flex items-center gap-3">
                    <button id="theme-toggle" class="p-2 text-gray-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors dark:text-gray-400 dark:hover:text-amber-400 dark:hover:bg-gray-800">
                        <i id="sun-icon" class="fas fa-sun hidden"></i>
                        <i id="moon-icon" class="fas fa-moon"></i>
                    </button>

                    <a href="/" target="_blank" class="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700">
                        <i class="fas fa-external-link-alt text-xs"></i>
                        <span>View Site</span>
                    </a>
                </div>
            </div>
        </header>

        <!-- Content -->
        <main class="flex-1 p-6 lg:p-8">
            <div class="max-w-7xl mx-auto">
                @yield('content')
            </div>
        </main>

        <!-- Footer -->
        <footer class="px-6 py-4 border-t border-gray-200 bg-white dark:bg-gray-900 dark:border-gray-800">
            <p class="text-sm text-center text-gray-500 dark:text-gray-400">
                &copy; {{ date('Y') }} Luxe Design Studio. All rights reserved.
            </p>
        </footer>
    </div>

    @yield('scripts')
</body>
</html>