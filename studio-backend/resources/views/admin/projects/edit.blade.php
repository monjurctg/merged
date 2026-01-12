@extends('admin.layouts.app')

@section('title', 'Edit Project')

@section('content')
<div class="py-6">
    <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Edit Project</h1>
        <a href="{{ route('admin.projects.index') }}" class="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-lg">
            Back to Projects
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

    <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <form action="{{ route('admin.projects.update', $project) }}" method="POST" enctype="multipart/form-data">
            @csrf
            @method('PUT')

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label for="title" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Title *
                    </label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value="{{ old('title', $project->title) }}"
                        class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 dark:bg-gray-700 dark:text-white"
                        required
                    >
                </div>

                <div>
                    <label for="slug" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Slug
                    </label>
                    <input
                        type="text"
                        id="slug"
                        name="slug"
                        value="{{ old('slug', $project->slug) }}"
                        class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 dark:bg-gray-700 dark:text-white"
                    >
                </div>

                <div>
                    <label for="category" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Category *
                    </label>
                    <input
                        type="text"
                        id="category"
                        name="category"
                        value="{{ old('category', $project->category) }}"
                        class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 dark:bg-gray-700 dark:text-white"
                        required
                    >
                </div>

                <div>
                    <label for="year" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Year *
                    </label>
                    <input
                        type="number"
                        id="year"
                        name="year"
                        value="{{ old('year', $project->year) }}"
                        min="1900"
                        max="2100"
                        class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 dark:bg-gray-700 dark:text-white"
                        required
                    >
                </div>

                <div>
                    <label for="location" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Location
                    </label>
                    <input
                        type="text"
                        id="location"
                        name="location"
                        value="{{ old('location', $project->location) }}"
                        class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 dark:bg-gray-700 dark:text-white"
                    >
                </div>

                <div>
                    <label for="featured_image" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Featured Image
                    </label>
                    @if($project->featured_image)
                        <div class="mb-2">
                            <img src="{{ asset($project->featured_image) }}" alt="{{ $project->title }}" class="h-20 w-20 rounded-md object-cover">
                        </div>
                    @endif
                    <input
                        type="file"
                        id="featured_image"
                        name="featured_image"
                        accept="image/*"
                        class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 dark:bg-gray-700 dark:text-white"
                    >
                </div>

                <div>
                    <label for="video_url" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Video URL
                    </label>
                    <input
                        type="url"
                        id="video_url"
                        name="video_url"
                        value="{{ old('video_url', $project->video_url) }}"
                        placeholder="https://youtube.com/watch?v=..."
                        class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 dark:bg-gray-700 dark:text-white"
                    >
                </div>

                <div>
                    <label for="order" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Display Order
                    </label>
                    <input
                        type="number"
                        id="order"
                        name="order"
                        value="{{ old('order', $project->order) }}"
                        min="0"
                        class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 dark:bg-gray-700 dark:text-white"
                    >
                </div>
            </div>

            <div class="mt-6">
                <label for="description" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Description *
                </label>
                <textarea
                    id="description"
                    name="description"
                    rows="4"
                    class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 dark:bg-gray-700 dark:text-white"
                    required
                >{{ old('description', $project->description) }}</textarea>
            </div>

            <div class="mt-6">
                <label for="overview" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Overview
                </label>
                <textarea
                    id="overview"
                    name="overview"
                    rows="3"
                    class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 dark:bg-gray-700 dark:text-white"
                    placeholder="Enter project overview as JSON array, e.g., ['Design Concept', 'Materials Used', 'Construction Process']"
                >{{ old('overview', $project->overview ? json_encode($project->overview) : '') }}</textarea>
            </div>

            <div class="mt-6">
                <label for="materials" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Materials
                </label>
                <textarea
                    id="materials"
                    name="materials"
                    rows="3"
                    class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 dark:bg-gray-700 dark:text-white"
                    placeholder="Enter materials as JSON array, e.g., ['Oak Wood', 'Marble', 'Glass']"
                >{{ old('materials', $project->materials ? json_encode($project->materials) : '') }}</textarea>
            </div>

            <div class="mt-6">
                <label for="images" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Additional Images
                </label>
                <textarea
                    id="images"
                    name="images"
                    rows="3"
                    class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 dark:bg-gray-700 dark:text-white"
                    placeholder="Enter image URLs as JSON array, e.g., ['image1.jpg', 'image2.jpg', 'image3.jpg']"
                >{{ old('images', $project->images ? json_encode($project->images) : '') }}</textarea>
            </div>

            <div class="mt-6 flex items-center">
                <input
                    type="checkbox"
                    id="is_featured"
                    name="is_featured"
                    value="1"
                    class="h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
                    {{ old('is_featured', $project->is_featured) ? 'checked' : '' }}
                >
                <label for="is_featured" class="ml-2 block text-sm text-gray-900 dark:text-white">
                    Feature this project
                </label>
            </div>

            <div class="mt-6">
                <button
                    type="submit"
                    class="bg-amber-600 hover:bg-amber-700 text-white font-medium py-2 px-4 rounded-lg"
                >
                    Update Project
                </button>
            </div>
        </form>
    </div>
</div>

<script>
// Auto-generate slug from title
document.getElementById('title').addEventListener('input', function() {
    const title = this.value;
    const slug = title.toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim('-');
    document.getElementById('slug').value = slug;
});
</script>
@endsection