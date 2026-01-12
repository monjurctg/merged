import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '../layouts/AdminLayout';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Calendar, Trash2, CheckCircle, XCircle, Clock } from 'lucide-react';
import { format } from 'date-fns';

export default function Bookings({ bookings }) {
    const { delete: destroy, patch, processing } = useForm();

    const updateStatus = (id, newStatus) => {
        patch(route('admin.bookings.update', id), {
            data: { status: newStatus },
            preserveScroll: true,
        });
    };

    const deleteBooking = (id) => {
        if (confirm('Are you sure you want to delete this booking?')) {
            destroy(route('admin.bookings.destroy', id), {
                preserveScroll: true,
            });
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'confirmed':
                return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Confirmed</Badge>;
            case 'completed':
                return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Completed</Badge>;
            case 'cancelled':
                return <Badge variant="destructive">Cancelled</Badge>;
            default:
                return <Badge variant="secondary">Pending</Badge>;
        }
    };

    return (
        <AdminLayout>
            <Head title="Bookings" />

            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Bookings</h1>
                    <p className="text-muted-foreground">Manage client consultation requests.</p>
                </div>
            </div>

            <div className="border rounded-lg bg-card shadow-sm">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Client</TableHead>
                            <TableHead>Contact</TableHead>
                            <TableHead>Preferred Date</TableHead>
                            <TableHead>Message</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {bookings.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                                    No bookings found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            bookings.map((booking) => (
                                <TableRow key={booking.id}>
                                    <TableCell className="font-medium">
                                        <div className="flex flex-col">
                                            <span>{booking.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-col text-sm">
                                            <span>{booking.email}</span>
                                            <span className="text-muted-foreground">{booking.phone}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        {booking.date ? format(new Date(booking.date), 'MMM dd, yyyy') : 'Flexible'}
                                    </TableCell>
                                    <TableCell className="max-w-xs truncate" title={booking.message}>
                                        {booking.message || '-'}
                                    </TableCell>
                                    <TableCell>{getStatusBadge(booking.status)}</TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <span className="sr-only">Open menu</span>
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onClick={() => updateStatus(booking.id, 'confirmed')}>
                                                    <CheckCircle className="mr-2 h-4 w-4 text-green-600" />
                                                    Mark Confirmed
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => updateStatus(booking.id, 'completed')}>
                                                    <Clock className="mr-2 h-4 w-4 text-blue-600" />
                                                    Mark Completed
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => updateStatus(booking.id, 'cancelled')}>
                                                    <XCircle className="mr-2 h-4 w-4 text-red-600" />
                                                    Mark Cancelled
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    onClick={() => deleteBooking(booking.id)}
                                                    className="text-red-600 focus:text-red-600"
                                                >
                                                    <Trash2 className="mr-2 h-4 w-4" />
                                                    Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </AdminLayout>
    );
}
