import React from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Edit({ teamMember }) {
    // Parse social links if it's a string, or default to array structure
    const initialSocialLinks = typeof teamMember.social_links === 'string'
        ? JSON.parse(teamMember.social_links)
        : (teamMember.social_links || []);

    // Ensure we have entries for our standard platforms so inputs are shown
    const platforms = ['facebook', 'twitter', 'linkedin', 'instagram'];
    const socialLinks = platforms.map(platform => {
        const existing = initialSocialLinks.find(apiLink => apiLink.platform === platform);
        return existing || { platform, url: '' };
    });

    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        name: teamMember.name || '',
        role: teamMember.role || '',
        bio: teamMember.bio || '',
        image: null,
        social_links: socialLinks,
    });

    const handleSocialChange = (index, value) => {
        const newLinks = [...data.social_links];
        newLinks[index].url = value;
        setData('social_links', newLinks);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(`/admin/team/${teamMember.id}`);
    };

    return (
        <AdminLayout>
            <Head title="Edit Team Member" />

            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Edit Team Member: {teamMember.name}</h2>
                    <Link
                        href="/admin/team"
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
                                <label className="block text-sm font-medium text-gray-700">Name</label>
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

                            {/* Image */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700">Profile Image</label>
                                {teamMember.image && (
                                    <div className="mb-2">
                                        <img src={`/storage/${teamMember.image}`} alt="Current" className="h-20 w-auto rounded" />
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

                            {/* Bio */}
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700">Bio</label>
                                <textarea
                                    value={data.bio}
                                    onChange={e => setData('bio', e.target.value)}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 h-32"
                                ></textarea>
                                {errors.bio && <div className="text-red-500 text-sm mt-1">{errors.bio}</div>}
                            </div>

                            {/* Social Links */}
                            <div className="md:col-span-2">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Social Links</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {data.social_links.map((link, index) => (
                                        <div key={link.platform}>
                                            <label className="block text-sm font-medium text-gray-700 capitalize">{link.platform}</label>
                                            <input
                                                type="url"
                                                value={link.url}
                                                onChange={e => handleSocialChange(index, e.target.value)}
                                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                                                placeholder={`https://${link.platform}.com/username`}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50"
                            >
                                {processing ? 'Updating...' : 'Update Member'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
