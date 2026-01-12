@extends('admin.layouts.app')

@section('title', 'Edit Portfolio')

@section('content')
<div class="py-6">
    <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Edit Portfolio</h1>
        <a href="{{ route('admin.portfolios.index') }}" class="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-lg">
            Back to Portfolios
        </a>
    </div>

    @if($errors->any())
        <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            <ul class="list-disc list-inside">
                @foreach($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <div class="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
        <form action="{{ route('admin.portfolios.update', $portfolio) }}" method="POST" enctype="multipart/form-data">
            @csrf
            @method('PUT')

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                <div class="col-span-1 md:col-span-2">
                    <label for="title" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title *</label>
                    <input type="text" name="title" id="title" value="{{ old('title', $portfolio->title) }}" required
                           class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                </div>

                <div class="col-span-1 md:col-span-2">
                    <label for="slug" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Slug</label>
                    <input type="text" name="slug" id="slug" value="{{ old('slug', $portfolio->slug) }}"
                           class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                </div>

                <div class="col-span-1 md:col-span-2">
                    <label for="description" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Short Description</label>
                    <textarea name="description" id="description" rows="2"
                              class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">{{ old('description', $portfolio->description) }}</textarea>
                </div>

                <div class="col-span-1">
                    <label for="category" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category *</label>
                    <input type="text" name="category" id="category" value="{{ old('category', $portfolio->category) }}" required
                           class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                </div>

                <div class="col-span-1">
                    <label for="year" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Year *</label>
                    <input type="number" name="year" id="year" value="{{ old('year', $portfolio->year) }}" min="1900" max="2100" required
                           class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                </div>

                <div class="col-span-1">
                    <label for="location" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Location</label>
                    <input type="text" name="location" id="location" value="{{ old('location', $portfolio->location) }}"
                           class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                </div>

                <div class="col-span-1">
                    <label for="order" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Display Order</label>
                    <input type="number" name="order" id="order" value="{{ old('order', $portfolio->order) }}" min="0"
                           class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                </div>

                <div class="col-span-1 md:col-span-2">
                    <label for="overview" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Project Overview</label>
                    <textarea name="overview" id="overview" rows="4"
                              class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">{{ old('overview', $portfolio->overview) }}</textarea>
                </div>

                <div class="col-span-1 md:col-span-2">
                    <label for="materials" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Materials Used</label>
                    <input type="text" name="materials" id="materials" value="{{ old('materials', is_array($portfolio->materials) ? implode(', ', $portfolio->materials) : $portfolio->materials) }}"
                           class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                    <p class="text-xs text-gray-500 mt-1">Separate multiple materials with commas</p>
                </div>

                <div class="col-span-1">
                    <label for="featured_image" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Featured Image</label>
                    @if($portfolio->featured_image)
                        <div class="mb-2">
                            <img src="{{ asset($portfolio->featured_image) }}" alt="{{ $portfolio->title }}" class="h-16 w-16 object-cover rounded">
                        </div>
                    @endif
                    <input type="file" name="featured_image" id="featured_image" accept="image/*"
                           class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                    <p class="text-xs text-gray-500 mt-1">Leave blank to keep current image</p>
                </div>

                <div class="col-span-1">
                    <label for="video_url" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Video URL</label>
                    <input type="url" name="video_url" id="video_url" value="{{ old('video_url', $portfolio->video_url) }}" placeholder="https://..."
                           class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                </div>

                <div class="col-span-1 md:col-span-2">
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Additional Images</label>
                    <div id="images-container">
                        @if(old('images'))
                            @foreach(old('images') as $index => $image)
                                <div class="image-row flex gap-2 mb-2">
                                    <input type="file" name="images[]" accept="image/*"
                                           class="flex-1 rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                                    <button type="button" class="remove-image bg-red-500 hover:bg-red-600 text-white px-3 rounded-lg">Remove</button>
                                </div>
                            @endforeach
                        @else
                            <div class="image-row flex gap-2 mb-2">
                                <input type="file" name="images[]" accept="image/*"
                                       class="flex-1 rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                                <button type="button" class="remove-image bg-red-500 hover:bg-red-600 text-white px-3 rounded-lg">Remove</button>
                            </div>
                        @endif
                    </div>
                    <button type="button" id="add-image" class="mt-2 bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1 rounded-lg text-sm">Add Image</button>
                    @if($portfolio->images && is_array($portfolio->images))
                        <div class="mt-2">
                            <p class="text-sm text-gray-700 dark:text-gray-300 mb-1">Current images:</p>
                            <div class="flex flex-wrap gap-2">
                                @foreach($portfolio->images as $image)
                                    @if($image)
                                        <div class="relative">
                                            <img src="{{ asset($image) }}" alt="Portfolio image" class="h-16 w-16 object-cover rounded">
                                        </div>
                                    @endif
                                @endforeach
                            </div>
                        </div>
                    @endif
                </div>

                <div class="col-span-1 md:col-span-2">
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Featured</label>
                    <div class="mt-1">
                        <label class="inline-flex items-center">
                            <input type="checkbox" name="is_featured" value="1" {{ old('is_featured', $portfolio->is_featured) ? 'checked' : '' }}
                                   class="rounded border-gray-300 text-amber-600 shadow-sm focus:border-amber-300 focus:ring focus:ring-amber-200 focus:ring-opacity-50">
                            <span class="ml-2 text-gray-700 dark:text-gray-300">Mark as featured portfolio</span>
                        </label>
                    </div>
                </div>
            </div>

            <div class="px-6 py-4 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-700">
                <button type="submit" class="bg-amber-600 hover:bg-amber-700 text-white font-medium py-2 px-4 rounded-lg">
                    Update Portfolio
                </button>
            </div>
        </form>
    </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('add-image').addEventListener('click', function() {
        const container = document.getElementById('images-container');
        const newRow = document.createElement('div');
        newRow.className = 'image-row flex gap-2 mb-2';
        newRow.innerHTML = `
            <input type="file" name="images[]" accept="image/*"
                   class="flex-1 rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
            <button type="button" class="remove-image bg-red-500 hover:bg-red-600 text-white px-3 rounded-lg">Remove</button>
        `;
        container.appendChild(newRow);
    });

    document.getElementById('images-container').addEventListener('click', function(e) {
        if (e.target.classList.contains('remove-image')) {
            e.target.closest('.image-row').remove();
        }
    });
});
</script>
@endsection