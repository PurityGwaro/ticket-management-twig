// Ticket management functions using localStorage

function getTickets(currentUser) {
    const ticketsStr = localStorage.getItem('tickets');
    const tickets = ticketsStr ? JSON.parse(ticketsStr) : [];
    return tickets.filter(ticket => ticket.userId === currentUser.id);
}

function getAllTicketsByStatus(status, userId) {
    const ticketsStr = localStorage.getItem('tickets');
    const tickets = ticketsStr ? JSON.parse(ticketsStr) : [];
    return tickets.filter(ticket => ticket.status === status && ticket.userId === userId);
}

function getTicketById(ticketId) {
    const ticketsStr = localStorage.getItem('tickets');
    const tickets = ticketsStr ? JSON.parse(ticketsStr) : [];
    return tickets.find(ticket => ticket.id === ticketId);
}

function createTicket(ticketData, currentUser) {
    const newTicket = {
        id: generateUUID(),
        ...ticketData,
        userId: currentUser.id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    const ticketsStr = localStorage.getItem('tickets');
    const tickets = ticketsStr ? JSON.parse(ticketsStr) : [];
    tickets.push(newTicket);
    localStorage.setItem('tickets', JSON.stringify(tickets));

    return newTicket;
}

function updateTicket(ticketId, updatedData) {
    const ticketsStr = localStorage.getItem('tickets');
    const tickets = ticketsStr ? JSON.parse(ticketsStr) : [];
    
    const updatedTickets = tickets.map(ticket =>
        ticket.id === ticketId 
            ? { ...ticket, ...updatedData, updatedAt: new Date().toISOString() } 
            : ticket
    );
    
    localStorage.setItem('tickets', JSON.stringify(updatedTickets));
    return updatedTickets.find(ticket => ticket.id === ticketId);
}

function deleteTicket(ticketId) {
    const ticketsStr = localStorage.getItem('tickets');
    const tickets = ticketsStr ? JSON.parse(ticketsStr) : [];
    
    const updatedTickets = tickets.filter(ticket => ticket.id !== ticketId);
    localStorage.setItem('tickets', JSON.stringify(updatedTickets));
    
    return updatedTickets;
}

function handleCreateTicket(event) {
    event.preventDefault();
    
    const currentUser = getCurrentUser();
    if (!currentUser) {
        showToast('You must be logged in to create a ticket', 'error');
        window.location.href = '/auth';
        return;
    }

    const ticketData = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        priority: document.getElementById('priority').value,
        status: document.getElementById('status').value
    };

    createTicket(ticketData, currentUser);
    showToast('Ticket created successfully', 'success');
    
    setTimeout(() => {
        window.location.href = '/tickets';
    }, 500);
}
