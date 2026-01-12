import React from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Edit({ service }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        title: service.title || '',
        description: service.description || '',
        image: null,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(`/admin/services/${service.id}`);
    };

    return (
        <AdminLayout>
            <Head title="Edit Service" />

            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Edit Service: {service.title}</h2>
                    <Link
                        href="/admin/services"
                        className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300"
                    >
                        Back to List
                    </Link>
                </div>

                <div className="bg-white shadow-md rounded-lg p-6">
                    <form onSubmit={handleSubmit} encType="multipart/form-data">
                        <div className="grid grid-cols-1 gap-6">
                            {/* Title */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Service Title</label>
                                <input
                                    type="text"
                                    value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                    required
                                />
                                {errors.title && <div className="text-red-500 text-sm mt-1">{errors.title}</div>}
                            </div>

                            {/* Image */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Service Image</label>
                                {service.image && (
                                    <div className="mb-2">
                                        <img src={`/storage/${service.image}`} alt="Current" className="h-20 w-auto rounded" />
                                    </div>
                                )}
                                <input
                                    type="file"
                                    onChange={e => setData('image', e.target.files[0])}
                                    className="mt-1 block w-full"
                                    accept="image/*"
                                />
                                {errors.image && <div className="text-red-500 text-sm mt-1">{errors.image}</div>}
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Description</label>
                                <textarea
                                    value={data.description}
                                    onChange={e => setData('description', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 h-32"
                                    required
                                ></textarea>
                                {errors.description && <div className="text-red-500 text-sm mt-1">{errors.description}</div>}
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50"
                            >
                                {processing ? 'Updating...' : 'Update Service'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
