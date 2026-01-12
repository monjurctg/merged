<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use App\Models\Testimonial;

class TestimonialController extends BaseController
{
    /**
     * Display a listing of the resource.
     *
     * @return JsonResponse
     */
    public function index(): JsonResponse
    {
        $testimonials = Testimonial::where('is_featured', true)
            ->orderBy('created_at', 'desc')
            ->get();

        return $this->sendResponse($testimonials, 'Testimonials retrieved successfully.');
    }
}