// --- Configuration & State ---
const MAX_SIZE = 7; // Limiting size for UI clarity
let queue = [];     // The Array implementing the Queue

// --- DOM Elements ---
const customerInput = document.getElementById('customerInput');
const queueContainer = document.getElementById('queueContainer');
const statusMessage = document.getElementById('statusMessage');

/**
 * 1. Enqueue Operation
 * Adds an element to the end of the queue (Array.push)
 */
function enqueueCustomer() {
    const name = customerInput.value.trim();

    // Validation: Empty Input
    if (!name) {
        showMessage("Please enter a valid customer name.", "error");
        return;
    }

    // Validation: Overflow (Queue Full)
    if (queue.length >= MAX_SIZE) {
        showMessage('Queue is full! Cannot add ${name}. (Max: ${MAX_SIZE}), "error"');
        return;
    }

    // Core Logic: Add to end of array
    queue.push(name);

    // UI Updates
    customerInput.value = ''; // Clear input
    showMessage('Customer "${name}" added to the queue., "success"');
    displayQueue();
    customerInput.focus();
}

/**
 * 2. Dequeue Operation
 * Removes element from the front of the queue (Array.shift)
 */
function dequeueCustomer() {
    // Validation: Underflow (Queue Empty)
    if (isEmpty()) {
        showMessage("Queue is empty. No customers to serve.", "error");
        return;
    }

    // Core Logic: Remove from front of array
    const servedCustomer = queue.shift();

    // UI Updates
    showMessage('Served customer: "${servedCustomer}", "success"');
    displayQueue();
}

/**
 * 3. Peek Operation
 * Looks at the front of the queue without removing
 */
function peekCustomer() {
    if (isEmpty()) {
        showMessage("Queue is empty.", "neutral");
        return;
    }

    // Core Logic: Access index 0
    const nextCustomer = queue[0];
    
    showMessage('Next customer to be served: `${nextCustomer}`, neutral');
}

/**
 * 4. Helper: Is Empty Check
 */
function isEmpty() {
    return queue.length === 0;
}

/**
 * 5. Display/Render Logic
 * Updates the DOM to reflect the current state of the queue array
 */
function displayQueue() {
    // Clear current display (keeping the labels)
    queueContainer.innerHTML = `
        <div class="queue-label label-head">HEAD (Served First)</div>
        <div class="queue-label label-tail">TAIL</div>
    `;

    if (isEmpty()) {
        const emptyMsg = document.createElement('div');
        emptyMsg.className = 'empty-placeholder';
        emptyMsg.textContent = "Queue is currently empty";
        queueContainer.appendChild(emptyMsg);
        return;
    }

    // Iterate through queue array and create elements
    queue.forEach((customer, index) => {
        const node = document.createElement('div');
        node.className = 'customer-node';
        
        // Content of the box
        node.innerHTML = `
            <span>${customer}</span>
            <small>Pos: ${index + 1}</small>
        `;

        queueContainer.appendChild(node);
    });
}

/**
 * 6. UI Helper: Show Message
 * Updates the status text and color based on type
 */
function showMessage(msg, type) {
    statusMessage.textContent = msg;
    
    // Reset classes
    statusMessage.className = 'status-message';
    
    // Apply specific class
    if (type === 'success') {
        statusMessage.classList.add('status-success');
    } else if (type === 'error') {
        statusMessage.classList.add('status-error');
    } else {
        statusMessage.classList.add('status-neutral');
    }
}

// Initialize: Allow 'Enter' key to trigger add
customerInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        enqueueCustomer();
    }
});