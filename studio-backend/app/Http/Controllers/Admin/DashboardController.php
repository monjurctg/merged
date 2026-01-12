<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Project;
use App\Models\Contact;
use App\Models\BlogPost;
use App\Models\User;
use App\Models\TeamMember;
use Carbon\Carbon;

class DashboardController extends Controller
{
    /**
     * Display the admin dashboard.
     */
    public function index()
    {
        // Get statistics for the dashboard
        $stats = [
            'projects' => Project::count(),
            'contacts' => Contact::count(),
            'blog_posts' => BlogPost::count(),
            'team_members' => TeamMember::count(),
            'recent_contacts' => Contact::latest()->take(5)->get()
        ];

        // Get projects data for the last 6 months
        $projectsData = $this->getProjectsData();

        return \Inertia\Inertia::render('Dashboard', [
            'stats' => $stats,
            'projectsData' => $projectsData,
        ]);
    }

    /**
     * Get projects data for the last 6 months
     */
    private function getProjectsData()
    {
        $data = [];
        $labels = [];

        // Get the last 6 months
        for ($i = 5; $i >= 0; $i--) {
            $date = Carbon::now()->subMonths($i);
            $labels[] = $date->format('M');

            $count = Project::whereYear('created_at', $date->year)
                          ->whereMonth('created_at', $date->month)
                          ->count();

            $data[] = $count;
        }

        return [
            'labels' => $labels,
            'data' => $data
        ];
    }
}