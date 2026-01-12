<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreProjectRequest;
use App\Http\Requests\UpdateProjectRequest;
use App\Models\Project;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class ProjectController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $this->authorize('view projects');
        $projects = Project::latest()->paginate(10);
        return \Inertia\Inertia::render('Projects/Index', compact('projects'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $this->authorize('create projects');
        return \Inertia\Inertia::render('Projects/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreProjectRequest $request)
    {
        $this->authorize('create projects');

        $data = $request->validated();

        // Generate slug if not provided
        if (empty($data['slug'])) {
            $data['slug'] = Str::slug($data['title']);
        }

        // Handle featured image upload
        if ($request->hasFile('featured_image')) {
            $data['featured_image'] = $request->file('featured_image')->store('project-images', 'public');
        }

        // Handle additional images
        if ($request->hasFile('images')) {
            $imagePaths = [];
            foreach ($request->file('images') as $image) {
                if ($image) {
                    $imagePaths[] = $image->store('project-images', 'public');
                }
            }
            $data['images'] = $imagePaths;
        }

        // Convert materials to array if provided as string
        if (isset($data['materials']) && is_string($data['materials'])) {
            $data['materials'] = array_filter(array_map('trim', explode(',', $data['materials'])));
        }

        // Convert overview to array if provided as string
        if (isset($data['overview']) && is_string($data['overview'])) {
            $data['overview'] = array_filter(array_map('trim', explode("\n", $data['overview'])));
        }

        $project = Project::create($data);

        return redirect()->route('admin.projects.index')->with('success', 'Project created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Project $project)
    {
        $this->authorize('view projects');
        return \Inertia\Inertia::render('Projects/Show', compact('project'));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Project $project)
    {
        $this->authorize('edit projects');
        return \Inertia\Inertia::render('Projects/Edit', compact('project'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateProjectRequest $request, Project $project)
    {
        $this->authorize('edit projects');

        $data = $request->validated();

        // Generate slug if not provided
        if (empty($data['slug'])) {
            $data['slug'] = Str::slug($data['title']);
        }

        // Handle featured image upload
        if ($request->hasFile('featured_image')) {
            // Delete old image if exists
            if ($project->featured_image) {
                Storage::disk('public')->delete($project->featured_image);
            }
            $data['featured_image'] = $request->file('featured_image')->store('project-images', 'public');
        }

        // Handle additional images
        if ($request->hasFile('images')) {
            // Delete old images
            if ($project->images && is_array($project->images)) {
                foreach ($project->images as $image) {
                    if ($image) {
                        Storage::disk('public')->delete($image);
                    }
                }
            }

            $imagePaths = [];
            foreach ($request->file('images') as $image) {
                if ($image) {
                    $imagePaths[] = $image->store('project-images', 'public');
                }
            }
            $data['images'] = $imagePaths;
        }

        // Convert materials to array if provided as string
        if (isset($data['materials']) && is_string($data['materials'])) {
            $data['materials'] = array_filter(array_map('trim', explode(',', $data['materials'])));
        }

        // Convert overview to array if provided as string
        if (isset($data['overview']) && is_string($data['overview'])) {
            $data['overview'] = array_filter(array_map('trim', explode("\n", $data['overview'])));
        }

        $project->update($data);

        return redirect()->route('admin.projects.index')->with('success', 'Project updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Project $project)
    {
        $this->authorize('delete projects');

        // Delete featured image if exists
        if ($project->featured_image) {
            Storage::disk('public')->delete($project->featured_image);
        }

        // Delete additional images
        if ($project->images && is_array($project->images)) {
            foreach ($project->images as $image) {
                if ($image) {
                    Storage::disk('public')->delete($image);
                }
            }
        }

        $project->delete();

        return redirect()->route('admin.projects.index')->with('success', 'Project deleted successfully.');
    }
}