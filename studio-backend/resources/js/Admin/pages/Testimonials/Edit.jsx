import React from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Edit({ testimonial }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        name: testimonial.name || '',
        role: testimonial.role || '',
        company: testimonial.company || '',
        content: testimonial.content || '',
        avatar: null,
        rating: testimonial.rating || 5,
        is_featured: Boolean(testimonial.is_featured),
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(`/admin/testimonials/${testimonial.id}`);
    };

    return (
        <AdminLayout>
            <Head title="Edit Testimonial" />

            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Edit Testimonial: {testimonial.name}</h2>
                    <Link
                        href="/admin/testimonials"
                        className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300"
                    >
                        Back to List
                    </Link>
                </div>

                <div className="bg-white shadow-md rounded-lg p-6">
                    <form onSubmit={handleSubmit} encType="multipart/form-data">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Client Name</label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                    required
                                />
                                {errors.name && <div className="text-red-500 text-sm mt-1">{errors.name}</div>}
                            </div>

                            {/* Role */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Role</label>
                                <input
                                    type="text"
                                    value={data.role}
                                    onChange={e => setData('role', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                    required
                                />
                                {errors.role && <div className="text-red-500 text-sm mt-1">{errors.role}</div>}
                            </div>

                            {/* Company */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Company</label>
                                <input
                                    type="text"
                                    value={data.company}
                                    onChange={e => setData('company', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                />
                                {errors.company && <div className="text-red-500 text-sm mt-1">{errors.company}</div>}
                            </div>

                            {/* Rating */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Rating (1-5)</label>
                                <select
                                    value={data.rating}
                                    onChange={e => setData('rating', parseInt(e.target.value))}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                    required
                                >
                                    <option value="5">5 Stars</option>
                                    <option value="4">4 Stars</option>
                                    <option value="3">3 Stars</option>
                                    <option value="2">2 Stars</option>
                                    <option value="1">1 Star</option>
                                </select>
                                {errors.rating && <div className="text-red-500 text-sm mt-1">{errors.rating}</div>}
                            </div>

                            {/* Avatar */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Avatar Image</label>
                                {testimonial.avatar && (
                                    <div className="mb-2">
                                        <img src={`/storage/${testimonial.avatar}`} alt="Current" className="h-20 w-20 rounded-full object-cover" />
                                    </div>
                                )}
                                <input
                                    type="file"
                                    onChange={e => setData('avatar', e.target.files[0])}
                                    className="mt-1 block w-full"
                                    accept="image/*"
                                />
                                {errors.avatar && <div className="text-red-500 text-sm mt-1">{errors.avatar}</div>}
                            </div>

                            {/* Featured */}
                            <div className="flex items-center h-full pt-6">
                                <label className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={data.is_featured}
                                        onChange={e => setData('is_featured', e.target.checked)}
                                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                                    />
                                    <span className="text-sm font-medium text-gray-700">Featured Testimonial</span>
                                </label>
                            </div>

                            {/* Content */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700">Content</label>
                                <textarea
                                    value={data.content}
                                    onChange={e => setData('content', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 h-32"
                                    required
                                ></textarea>
                                {errors.content && <div className="text-red-500 text-sm mt-1">{errors.content}</div>}
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50"
                            >
                                {processing ? 'Updating...' : 'Update Testimonial'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
