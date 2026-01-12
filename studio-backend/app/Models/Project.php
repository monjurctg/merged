<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Project extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'description',
        'category',
        'location',
        'year',
        'overview',
        'materials',
        'featured_image',
        'images',
        'video_url',
        'is_featured',
        'order',
    ];

    protected $casts = [
        'is_featured' => 'boolean',
        'overview' => 'array',
        'materials' => 'array',
        'images' => 'array',
        'year' => 'integer',
        'order' => 'integer',
    ];
}