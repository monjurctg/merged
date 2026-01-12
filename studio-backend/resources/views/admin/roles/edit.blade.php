@extends('admin.layouts.app')

@section('content')
<div class="py-6">
    <div class="flex justify-between items-center mb-6">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Edit Role</h1>
        <a href="{{ route('admin.users.roles') }}" class="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-lg">
            Back to Roles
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
        <form action="{{ route('admin.users.update-role', $role) }}" method="POST">
            @csrf
            @method('PUT')

            <div class="mb-6">
                <label for="name" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Role Name
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value="{{ old('name', $role->name) }}"
                    class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500 dark:bg-gray-700 dark:text-white"
                    required
                >
            </div>

            <div class="mb-6">
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Permissions
                </label>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                    @foreach($permissions as $permission)
                        <div class="flex items-center">
                            <input
                                type="checkbox"
                                id="permission_{{ $permission->id }}"
                                name="permissions[]"
                                value="{{ $permission->id }}"
                                class="h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
                                {{ in_array($permission->id, old('permissions', $role->permissions->pluck('id')->toArray())) ? 'checked' : '' }}
                            >
                            <label for="permission_{{ $permission->id }}" class="ml-2 block text-sm text-gray-900 dark:text-white">
                                {{ $permission->name }}
                            </label>
                        </div>
                    @endforeach
                </div>
            </div>

            <div class="mt-6">
                <button
                    type="submit"
                    class="bg-amber-600 hover:bg-amber-700 text-white font-medium py-2 px-4 rounded-lg"
                >
                    Update Role
                </button>
            </div>
        </form>
    </div>
</div>
@endsection