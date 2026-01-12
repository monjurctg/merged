<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePortfolioRequest;
use App\Http\Requests\UpdatePortfolioRequest;
use App\Models\Portfolio;
use Illuminate\Support\Str;

class PortfolioController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $portfolios = Portfolio::latest()->paginate(10);
        return view('admin.portfolios.index', compact('portfolios'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return view('admin.portfolios.create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StorePortfolioRequest $request)
    {
        $data = $request->validated();
        
        // Generate slug if not provided
        if (empty($data['slug'])) {
            $data['slug'] = Str::slug($data['title']);
        }
        
        // Handle featured image upload
        if ($request->hasFile('featured_image')) {
            $data['featured_image'] = $request->file('featured_image')->store('portfolio-images', 'public');
        }
        
        // Handle additional images
        if ($request->hasFile('images')) {
            $imagePaths = [];
            foreach ($request->file('images') as $image) {
                if ($image) {
                    $imagePaths[] = $image->store('portfolio-images', 'public');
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
        
        // Set featured status
        $data['is_featured'] = $request->has('is_featured');
        
        $portfolio = Portfolio::create($data);
        
        return redirect()->route('admin.portfolios.index')->with('success', 'Portfolio item created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Portfolio $portfolio)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Portfolio $portfolio)
    {
        return view('admin.portfolios.edit', compact('portfolio'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatePortfolioRequest $request, Portfolio $portfolio)
    {
        $data = $request->validated();
        
        // Generate slug if not provided
        if (empty($data['slug'])) {
            $data['slug'] = Str::slug($data['title']);
        }
        
        // Handle featured image upload
        if ($request->hasFile('featured_image')) {
            // Delete old image if exists
            if ($portfolio->featured_image) {
                \Storage::disk('public')->delete($portfolio->featured_image);
            }
            $data['featured_image'] = $request->file('featured_image')->store('portfolio-images', 'public');
        }
        
        // Handle additional images
        if ($request->hasFile('images')) {
            // Delete old images
            if ($portfolio->images && is_array($portfolio->images)) {
                foreach ($portfolio->images as $image) {
                    if ($image) {
                        \Storage::disk('public')->delete($image);
                    }
                }
            }
            
            $imagePaths = [];
            foreach ($request->file('images') as $image) {
                if ($image) {
                    $imagePaths[] = $image->store('portfolio-images', 'public');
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
        
        // Set featured status
        $data['is_featured'] = $request->has('is_featured');
        
        $portfolio->update($data);
        
        return redirect()->route('admin.portfolios.index')->with('success', 'Portfolio item updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Portfolio $portfolio)
    {
        // Delete featured image if exists
        if ($portfolio->featured_image) {
            \Storage::disk('public')->delete($portfolio->featured_image);
        }
        
        // Delete additional images
        if ($portfolio->images && is_array($portfolio->images)) {
            foreach ($portfolio->images as $image) {
                if ($image) {
                    \Storage::disk('public')->delete($image);
                }
            }
        }
        
        $portfolio->delete();
        
        return redirect()->route('admin.portfolios.index')->with('success', 'Portfolio item deleted successfully.');
    }
}