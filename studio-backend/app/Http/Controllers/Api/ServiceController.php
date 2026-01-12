<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use App\Models\Service;

class ServiceController extends BaseController
{
    /**
     * Display a listing of the resource.
     *
     * @return JsonResponse
     */
    public function index(): JsonResponse
    {
        $services = Service::orderBy('order')->get();

        return $this->sendResponse($services, 'Services retrieved successfully.');
    }
}