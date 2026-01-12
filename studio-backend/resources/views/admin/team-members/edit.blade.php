@extends('admin.layouts.app')

@section('title', 'Edit Team Member')

@section('content')
<div class="py-6">
    <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Edit Team Member</h1>
        <a href="{{ route('admin.team-members.index') }}" class="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-lg">
            Back to Members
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
        <form action="{{ route('admin.team-members.update', $teamMember) }}" method="POST" enctype="multipart/form-data">
            @csrf
            @method('PUT')

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
                <div class="col-span-1 md:col-span-2">
                    <label for="name" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name *</label>
                    <input type="text" name="name" id="name" value="{{ old('name', $teamMember->name) }}" required
                           class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                </div>

                <div class="col-span-1 md:col-span-2">
                    <label for="role" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Role *</label>
                    <input type="text" name="role" id="role" value="{{ old('role', $teamMember->role) }}" required
                           class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                </div>

                <div class="col-span-1 md:col-span-2">
                    <label for="bio" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Bio</label>
                    <textarea name="bio" id="bio" rows="4"
                              class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">{{ old('bio', $teamMember->bio) }}</textarea>
                </div>

                <div class="col-span-1">
                    <label for="image" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Profile Image</label>
                    @if($teamMember->image)
                        <div class="mb-2">
                            <img src="{{ asset($teamMember->image) }}" alt="{{ $teamMember->name }}" class="h-16 w-16 rounded-full object-cover">
                        </div>
                    @endif
                    <input type="file" name="image" id="image" accept="image/*"
                           class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                    <p class="text-xs text-gray-500 mt-1">Leave blank to keep current image</p>
                </div>

                <div class="col-span-1">
                    <label for="order" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Display Order</label>
                    <input type="number" name="order" id="order" value="{{ old('order', $teamMember->order) }}" min="0"
                           class="w-full rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                </div>

                <div class="col-span-1 md:col-span-2">
                    <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Social Links</label>
                    <div id="social-links-container">
                        @if(old('social_links') || $teamMember->social_links)
                            @php
                                $socialLinks = old('social_links', $teamMember->social_links ?? []);
                                $index = 0;
                            @endphp
                            @foreach($socialLinks as $link)
                                <div class="social-link-row flex gap-2 mb-2">
                                    <select name="social_links[{{ $index }}][platform]" class="w-1/4 rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                                        <option value="">Select Platform</option>
                                        <option value="facebook" {{ isset($link['platform']) && $link['platform'] == 'facebook' ? 'selected' : '' }}>Facebook</option>
                                        <option value="twitter" {{ isset($link['platform']) && $link['platform'] == 'twitter' ? 'selected' : '' }}>Twitter</option>
                                        <option value="instagram" {{ isset($link['platform']) && $link['platform'] == 'instagram' ? 'selected' : '' }}>Instagram</option>
                                        <option value="linkedin" {{ isset($link['platform']) && $link['platform'] == 'linkedin' ? 'selected' : '' }}>LinkedIn</option>
                                        <option value="youtube" {{ isset($link['platform']) && $link['platform'] == 'youtube' ? 'selected' : '' }}>YouTube</option>
                                    </select>
                                    <input type="url" name="social_links[{{ $index }}][url]" placeholder="https://..." value="{{ $link['url'] ?? '' }}"
                                           class="flex-1 rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                                    <button type="button" class="remove-social-link bg-red-500 hover:bg-red-600 text-white px-3 rounded-lg">Remove</button>
                                </div>
                                @php $index++; @endphp
                            @endforeach
                        @else
                            <div class="social-link-row flex gap-2 mb-2">
                                <select name="social_links[0][platform]" class="w-1/4 rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                                    <option value="">Select Platform</option>
                                    <option value="facebook">Facebook</option>
                                    <option value="twitter">Twitter</option>
                                    <option value="instagram">Instagram</option>
                                    <option value="linkedin">LinkedIn</option>
                                    <option value="youtube">YouTube</option>
                                </select>
                                <input type="url" name="social_links[0][url]" placeholder="https://..."
                                       class="flex-1 rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                                <button type="button" class="remove-social-link bg-red-500 hover:bg-red-600 text-white px-3 rounded-lg">Remove</button>
                            </div>
                        @endif
                    </div>
                    <button type="button" id="add-social-link" class="mt-2 bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1 rounded-lg text-sm">Add Social Link</button>
                </div>
            </div>

            <div class="px-6 py-4 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-700">
                <button type="submit" class="bg-amber-600 hover:bg-amber-700 text-white font-medium py-2 px-4 rounded-lg">
                    Update Team Member
                </button>
            </div>
        </form>
    </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function() {
    let socialLinkIndex = {{ old('social_links') ? count(old('social_links')) : ($teamMember->social_links ? count($teamMember->social_links) : 1) }};

    document.getElementById('add-social-link').addEventListener('click', function() {
        const container = document.getElementById('social-links-container');
        const newRow = document.createElement('div');
        newRow.className = 'social-link-row flex gap-2 mb-2';
        newRow.innerHTML = `
            <select name="social_links[${socialLinkIndex}][platform]" class="w-1/4 rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
                <option value="">Select Platform</option>
                <option value="facebook">Facebook</option>
                <option value="twitter">Twitter</option>
                <option value="instagram">Instagram</option>
                <option value="linkedin">LinkedIn</option>
                <option value="youtube">YouTube</option>
            </select>
            <input type="url" name="social_links[${socialLinkIndex}][url]" placeholder="https://..."
                   class="flex-1 rounded-lg border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white shadow-sm focus:border-amber-500 focus:ring-amber-500">
            <button type="button" class="remove-social-link bg-red-500 hover:bg-red-600 text-white px-3 rounded-lg">Remove</button>
        `;
        container.appendChild(newRow);
        socialLinkIndex++;
    });

    document.getElementById('social-links-container').addEventListener('click', function(e) {
        if (e.target.classList.contains('remove-social-link')) {
            e.target.closest('.social-link-row').remove();
        }
    });
});
</script>
@endsection