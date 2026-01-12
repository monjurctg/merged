<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTeamMemberRequest;
use App\Http\Requests\UpdateTeamMemberRequest;
use App\Models\TeamMember;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class TeamMemberController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $this->authorize('view team members');
        $teamMembers = TeamMember::latest()->paginate(10);
        return Inertia::render('Team/Index', compact('teamMembers'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $this->authorize('create team members');
        return Inertia::render('Team/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreTeamMemberRequest $request)
    {
        $this->authorize('create team members');

        $data = $request->validated();

        // Handle image upload
        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('team-images', 'public');
        }

        // Process social links
        if (isset($data['social_links'])) {
            // Filter out empty social links
            $socialLinks = array_filter($data['social_links'], function($link) {
                return !empty($link['platform']) && !empty($link['url']);
            });
            $data['social_links'] = array_values($socialLinks);
        }

        $teamMember = TeamMember::create($data);

        return redirect()->route('admin.team-members.index')->with('success', 'Team member created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(TeamMember $teamMember)
    {
        $this->authorize('view team members');
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(TeamMember $teamMember)
    {
        $this->authorize('edit team members');
        return Inertia::render('Team/Edit', compact('teamMember'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateTeamMemberRequest $request, TeamMember $teamMember)
    {
        $this->authorize('edit team members');

        $data = $request->validated();

        // Handle image upload
        if ($request->hasFile('image')) {
            // Delete old image if exists
            if ($teamMember->image) {
                Storage::disk('public')->delete($teamMember->image);
            }
            $data['image'] = $request->file('image')->store('team-images', 'public');
        }

        // Process social links
        if (isset($data['social_links'])) {
            // Filter out empty social links
            $socialLinks = array_filter($data['social_links'], function($link) {
                return !empty($link['platform']) && !empty($link['url']);
            });
            $data['social_links'] = array_values($socialLinks);
        }

        $teamMember->update($data);

        return redirect()->route('admin.team-members.index')->with('success', 'Team member updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(TeamMember $teamMember)
    {
        $this->authorize('delete team members');

        // Delete image if exists
        if ($teamMember->image) {
            Storage::disk('public')->delete($teamMember->image);
        }

        $teamMember->delete();

        return redirect()->route('admin.team-members.index')->with('success', 'Team member deleted successfully.');
    }
}