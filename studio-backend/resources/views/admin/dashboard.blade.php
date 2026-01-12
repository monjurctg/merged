@extends('admin.layouts.app')

@section('title', 'Dashboard - Luxe Design Studio')
@section('header', 'Dashboard')

@section('content')
    <div class="mb-8">
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Welcome back, {{ auth()->user()->name }}!</h2>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">Here's what's happening with your projects today.</p>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="card p-6 border-l-4 border-l-blue-500">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Total Projects</p>
                    <p class="text-3xl font-bold text-gray-900 dark:text-white mt-1">{{ $stats['projects'] ?? 0 }}</p>
                </div>
                <div class="h-12 w-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                    <i class="fas fa-project-diagram text-blue-600 dark:text-blue-400 text-xl"></i>
                </div>
            </div>
            <div class="mt-4 flex items-center text-sm">
                <span class="text-green-600 dark:text-green-400 font-medium flex items-center">
                    <i class="fas fa-arrow-up mr-1"></i> 20.1%
                </span>
                <span class="text-gray-400 ml-2">from last month</span>
            </div>
        </div>

        <div class="card p-6 border-l-4 border-l-green-500">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-sm font-medium text-gray-500 dark:text-gray-400">New Contacts</p>
                    <p class="text-3xl font-bold text-gray-900 dark:text-white mt-1">{{ $stats['contacts'] ?? 0 }}</p>
                </div>
                <div class="h-12 w-12 rounded-xl bg-green-50 dark:bg-green-900/20 flex items-center justify-center">
                    <i class="fas fa-users text-green-600 dark:text-green-400 text-xl"></i>
                </div>
            </div>
            <div class="mt-4 flex items-center text-sm">
                <span class="text-green-600 dark:text-green-400 font-medium flex items-center">
                    <i class="fas fa-arrow-up mr-1"></i> 180.1%
                </span>
                <span class="text-gray-400 ml-2">from last month</span>
            </div>
        </div>

        <div class="card p-6 border-l-4 border-l-purple-500">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Blog Posts</p>
                    <p class="text-3xl font-bold text-gray-900 dark:text-white mt-1">{{ $stats['blog_posts'] ?? 0 }}</p>
                </div>
                <div class="h-12 w-12 rounded-xl bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center">
                    <i class="fas fa-blog text-purple-600 dark:text-purple-400 text-xl"></i>
                </div>
            </div>
            <div class="mt-4 flex items-center text-sm">
                <span class="text-green-600 dark:text-green-400 font-medium flex items-center">
                    <i class="fas fa-arrow-up mr-1"></i> 19%
                </span>
                <span class="text-gray-400 ml-2">from last month</span>
            </div>
        </div>

        <div class="card p-6 border-l-4 border-l-amber-500">
            <div class="flex items-center justify-between">
                <div>
                    <p class="text-sm font-medium text-gray-500 dark:text-gray-400">Team Members</p>
                    <p class="text-3xl font-bold text-gray-900 dark:text-white mt-1">{{ $stats['team_members'] ?? 0 }}</p>
                </div>
                <div class="h-12 w-12 rounded-xl bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center">
                    <i class="fas fa-user-friends text-amber-600 dark:text-amber-400 text-xl"></i>
                </div>
            </div>
            <div class="mt-4 flex items-center text-sm">
                <span class="text-green-600 dark:text-green-400 font-medium flex items-center">
                    <i class="fas fa-arrow-up mr-1"></i> 5%
                </span>
                <span class="text-gray-400 ml-2">from last month</span>
            </div>
        </div>
    </div>

    <!-- Charts -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div class="card col-span-1 lg:col-span-2 p-6">
            <div class="flex items-center justify-between mb-6">
                <h2 class="text-lg font-bold text-gray-900 dark:text-white">Projects Overview</h2>
                <button class="text-sm text-amber-600 hover:text-amber-700 font-medium">View Report</button>
            </div>
            <div class="relative h-72">
                <canvas id="projectsChart"></canvas>
            </div>
        </div>

        <div class="card p-6">
            <div class="flex items-center justify-between mb-6">
                <h2 class="text-lg font-bold text-gray-900 dark:text-white">Traffic Sources</h2>
                <button class="text-sm text-amber-600 hover:text-amber-700 font-medium">Details</button>
            </div>
            <div class="relative h-72 flex items-center justify-center">
                <canvas id="trafficChart"></canvas>
            </div>
        </div>
    </div>

    <!-- Recent Contacts -->
    <div class="card overflow-hidden">
        <div class="px-6 py-5 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
            <h2 class="text-lg font-bold text-gray-900 dark:text-white">Recent Contacts</h2>
            <a href="#" class="text-sm text-amber-600 hover:text-amber-700 font-medium">View All</a>
        </div>
        <div class="overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead class="bg-gray-50 dark:bg-gray-800">
                    <tr>
                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Name</th>
                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Email</th>
                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Subject</th>
                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Date</th>
                        <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Action</th>
                    </tr>
                </thead>
                <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    @if(isset($stats['recent_contacts']) && count($stats['recent_contacts']) > 0)
                        @foreach($stats['recent_contacts'] as $contact)
                        <tr class="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                            <td class="px-6 py-4 whitespace-nowrap">
                                <div class="flex items-center">
                                    <div class="h-10 w-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-white shadow-sm">
                                        <span class="font-bold text-sm">
                                            {{ substr($contact->name, 0, 1) }}
                                        </span>
                                    </div>
                                    <div class="ml-4">
                                        <div class="text-sm font-medium text-gray-900 dark:text-white">{{ $contact->name }}</div>
                                    </div>
                                </div>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                {{ $contact->email }}
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                <span class="px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-xs font-medium">
                                    {{ Str::limit($contact->subject, 20) }}
                                </span>
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                {{ $contact->created_at->diffForHumans() }}
                            </td>
                            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <a href="#" class="text-amber-600 hover:text-amber-900 dark:hover:text-amber-400">View</a>
                            </td>
                        </tr>
                        @endforeach
                    @else
                        <tr>
                            <td colspan="5" class="px-6 py-8 text-center text-sm text-gray-500 dark:text-gray-400">
                                <div class="flex flex-col items-center justify-center">
                                    <i class="fas fa-inbox text-4xl text-gray-300 mb-3"></i>
                                    <p>No recent contacts found</p>
                                </div>
                            </td>
                        </tr>
                    @endif
                </tbody>
            </table>
        </div>
    </div>
@endsection

@section('scripts')
<script>
    document.addEventListener('DOMContentLoaded', function() {
        // Common chart options
        const commonOptions = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: document.documentElement.classList.contains('dark') ? '#9ca3af' : '#4b5563',
                        font: { family: "'Inter', sans-serif" }
                    }
                }
            },
            scales: {
                y: {
                    grid: {
                        color: document.documentElement.classList.contains('dark') ? '#374151' : '#e5e7eb',
                        borderDash: [5, 5]
                    },
                    ticks: { color: document.documentElement.classList.contains('dark') ? '#9ca3af' : '#6b7280' }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: document.documentElement.classList.contains('dark') ? '#9ca3af' : '#6b7280' }
                }
            }
        };

        // Projects chart
        const projectsCtx = document.getElementById('projectsChart').getContext('2d');
        const projectsChart = new Chart(projectsCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Projects',
                    data: [4, 3, 5, 4, 6, 8],
                    backgroundColor: '#d97706', // amber-600
                    borderRadius: 4,
                    barThickness: 20
                }]
            },
            options: commonOptions
        });

        // Traffic chart
        const trafficCtx = document.getElementById('trafficChart').getContext('2d');
        const trafficChart = new Chart(trafficCtx, {
            type: 'doughnut',
            data: {
                labels: ['Direct', 'Social', 'Referral'],
                datasets: [{
                    data: [40, 30, 30],
                    backgroundColor: ['#d97706', '#10b981', '#3b82f6'],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                ...commonOptions,
                cutout: '70%',
                scales: { display: false }
            }
        });
    });
</script>
@endsection