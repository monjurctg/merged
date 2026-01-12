<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    /**
     * Display a listing of contacts / leads.
     */
    public function index()
    {
        $contacts = Contact::latest()->paginate(20);

        return \Inertia\Inertia::render('Contacts/Index', [
            'contacts' => $contacts
        ]);
    }

    /**
     * Display the specified contact.
     */
    public function show(Contact $contact)
    {
        return \Inertia\Inertia::render('Contacts/Show', [
            'contact' => $contact
        ]);
    }

    /**
     * Update contact status.
     */
    public function update(Request $request, Contact $contact)
    {
        $validated = $request->validate([
            'status' => 'required|in:new,contacted,qualified,converted,archived'
        ]);

        $contact->update($validated);

        return redirect()->route('admin.contacts.index')
            ->with('success', 'Contact status updated successfully.');
    }

    /**
     * Remove the specified contact from storage.
     */
    public function destroy(Contact $contact)
    {
        $contact->delete();

        return redirect()->route('admin.contacts.index')
            ->with('success', 'Contact deleted successfully.');
    }
}
