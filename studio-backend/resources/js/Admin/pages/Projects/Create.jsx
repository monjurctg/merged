import React from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        subtitle: '',
        category: '',
        client: '',
        location: '',
        completion_date: '',
        area_size: '',
        overview: '',
        featured_image: null,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/projects');
    };

    return (
        <AdminLayout>
            <Head title="Create Project" />

            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Create New Project</h2>
                    <Link
                        href="/admin/projects"
                        className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300"
                    >
                        Back to List
                    </Link>
                </div>

                <div className="bg-white shadow-md rounded-lg p-6">
                    <form onSubmit={handleSubmit} encType="multipart/form-data">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Title */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Project Title</label>
                                <input
                                    type="text"
                                    value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                    required
                                />
                                {errors.title && <div className="text-red-500 text-sm mt-1">{errors.title}</div>}
                            </div>

                            {/* Subtitle */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Subtitle</label>
                                <input
                                    type="text"
                                    value={data.subtitle}
                                    onChange={e => setData('subtitle', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                />
                                {errors.subtitle && <div className="text-red-500 text-sm mt-1">{errors.subtitle}</div>}
                            </div>

                            {/* Category */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Category</label>
                                <select
                                    value={data.category}
                                    onChange={e => setData('category', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                    required
                                >
                                    <option value="">Select Category</option>
                                    <option value="Residential">Residential</option>
                                    <option value="Commercial">Commercial</option>
                                    <option value="Hospitality">Hospitality</option>
                                </select>
                                {errors.category && <div className="text-red-500 text-sm mt-1">{errors.category}</div>}
                            </div>

                            {/* Client */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Client</label>
                                <input
                                    type="text"
                                    value={data.client}
                                    onChange={e => setData('client', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                />
                                {errors.client && <div className="text-red-500 text-sm mt-1">{errors.client}</div>}
                            </div>

                            {/* Location */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Location</label>
                                <input
                                    type="text"
                                    value={data.location}
                                    onChange={e => setData('location', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                />
                                {errors.location && <div className="text-red-500 text-sm mt-1">{errors.location}</div>}
                            </div>

                            {/* Completion Date */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Completion Date</label>
                                <input
                                    type="date"
                                    value={data.completion_date}
                                    onChange={e => setData('completion_date', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                />
                                {errors.completion_date && <div className="text-red-500 text-sm mt-1">{errors.completion_date}</div>}
                            </div>

                            {/* Area Size */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Area Size</label>
                                <input
                                    type="text"
                                    value={data.area_size}
                                    onChange={e => setData('area_size', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                />
                                {errors.area_size && <div className="text-red-500 text-sm mt-1">{errors.area_size}</div>}
                            </div>

                            {/* Featured Image */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Featured Image</label>
                                <input
                                    type="file"
                                    onChange={e => setData('featured_image', e.target.files[0])}
                                    className="mt-1 block w-full"
                                    accept="image/*"
                                />
                                {errors.featured_image && <div className="text-red-500 text-sm mt-1">{errors.featured_image}</div>}
                            </div>

                            {/* Overview */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700">Overview</label>
                                <textarea
                                    value={data.overview}
                                    onChange={e => setData('overview', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 h-32"
                                ></textarea>
                                {errors.overview && <div className="text-red-500 text-sm mt-1">{errors.overview}</div>}
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50"
                            >
                                {processing ? 'Creating...' : 'Create Project'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
