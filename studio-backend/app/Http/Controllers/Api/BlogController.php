<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use App\Models\BlogPost;

class BlogController extends BaseController
{
    /**
     * Display a listing of the resource.
     *
     * @return JsonResponse
     */
    public function index(): JsonResponse
    {
        $posts = BlogPost::where('is_published', true)
            ->orderBy('published_at', 'desc')
            ->get();

        return $this->sendResponse($posts, 'Blog posts retrieved successfully.');
    }

    /**
     * Display the specified resource.
     *
     * @param string $slug
     * @return JsonResponse
     */
    public function show(string $slug): JsonResponse
    {
        $post = BlogPost::where('slug', $slug)
            ->where('is_published', true)
            ->first();

        if (!$post) {
            return $this->sendError('Blog post not found.');
        }

        return $this->sendResponse($post, 'Blog post retrieved successfully.');
    }
}