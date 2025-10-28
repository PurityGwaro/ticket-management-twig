// Ticket detail page functionality

// Check authentication
if (!isAuthenticated()) {
    window.location.href = '/auth';
}

const currentUser = getCurrentUser();
if (currentUser) {
    document.getElementById('user-email').textContent = currentUser.email;
}

// Get ticket ID from URL path
const pathParts = window.location.pathname.split('/');
const ticketId = pathParts[pathParts.length - 1];

if (!ticketId) {
    showToast('Ticket not found', 'error');
    setTimeout(() => {
        window.location.href = '/tickets';
    }, 1000);
}

// Load ticket details
const ticket = getTicketById(ticketId);

if (!ticket) {
    showToast('Ticket not found', 'error');
    setTimeout(() => {
        window.location.href = '/tickets';
    }, 1000);
} else {
    renderTicketDetail(ticket);
}

function renderTicketDetail(ticket) {
    const container = document.getElementById('ticket-detail-container');
    
    container.innerHTML = `
        <div class="bg-gradient-to-r from-blue-50 to-indigo-50 px-8 py-6 border-b border-gray-200">
            <h1 class="text-3xl font-bold text-gray-800 mb-4">${ticket.title}</h1>
            <div class="flex flex-wrap items-center gap-2 sm:gap-3">
                <span class="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium ${getStatusColor(ticket.status)}">
                    ${formatStatus(ticket.status)}
                </span>
                <span class="px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-medium ${getPriorityColor(ticket.priority)}">
                    ${ticket.priority}
                </span>
            </div>
        </div>

        <div class="p-4 sm:p-6 md:p-8">
            <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
                <h2 class="text-lg sm:text-xl font-semibold text-gray-800">Ticket Details</h2>
                <div class="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
                    <button
                        onclick="openEditModal()"
                        class="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 sm:px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors cursor-pointer text-sm sm:text-base"
                    >
                        Edit
                    </button>
                    <button
                        onclick="handleDeleteTicket('${ticket.id}')"
                        class="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 sm:px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors cursor-pointer text-sm sm:text-base"
                    >
                        Delete
                    </button>
                </div>
            </div>

            <div class="mb-6 sm:mb-8">
                <h3 class="text-base sm:text-lg font-semibold text-gray-700 mb-2">Description</h3>
                <p class="text-gray-700 leading-relaxed text-sm sm:text-base">${ticket.description}</p>
            </div>

            <div class="border-t border-gray-200 pt-4 sm:pt-6">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div class="flex flex-col items-start gap-2">
                        <p class="text-xs sm:text-sm text-gray-500 mb-1">Ticket ID</p>
                        <p class="text-gray-800 font-mono text-xs sm:text-sm break-all">${ticket.id}</p>
                    </div>
                    <div class="flex flex-col items-start gap-2">
                        <p class="text-xs sm:text-sm text-gray-500 mb-1">Created At</p>
                        <p class="text-gray-800 text-xs sm:text-sm">${new Date(ticket.createdAt).toLocaleString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                        })}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function openEditModal() {
    const modal = document.getElementById('edit-modal');
    modal.classList.remove('hidden');
    
    // Populate form with current ticket data
    document.getElementById('edit-ticket-id').value = ticket.id;
    document.getElementById('edit-title').value = ticket.title;
    document.getElementById('edit-description').value = ticket.description;
    document.getElementById('edit-priority').value = ticket.priority;
    document.getElementById('edit-status').value = ticket.status;
}

function closeEditModal() {
    const modal = document.getElementById('edit-modal');
    modal.classList.add('hidden');
}

function handleUpdateTicket(event) {
    event.preventDefault();
    
    const ticketId = document.getElementById('edit-ticket-id').value;
    const updatedData = {
        title: document.getElementById('edit-title').value,
        description: document.getElementById('edit-description').value,
        priority: document.getElementById('edit-priority').value,
        status: document.getElementById('edit-status').value
    };

    const updatedTicket = updateTicket(ticketId, updatedData);
    
    showToast('Ticket updated successfully', 'success');
    closeEditModal();
    
    // Reload the page to show updated data
    setTimeout(() => {
        window.location.reload();
    }, 500);
}

function handleDeleteTicket(ticketId) {
    if (confirm('Are you sure you want to delete this ticket?')) {
        deleteTicket(ticketId);
        showToast('Ticket deleted successfully', 'success');
        setTimeout(() => {
            window.location.href = '/tickets';
        }, 500);
    }
}
