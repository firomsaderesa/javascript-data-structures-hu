
export class Queue {
    constructor() {
        this.items = [];
    }

    // Add an item to the back
    enqueue(value) {
        this.items.push(value);
    }

    // Remove and return the front item
    dequeue() {
        return this.items.shift();
    }

    // View the first item
    front() {
        return this.items[0];
    }

    // View the last item
    rear() {
        return this.items[this.items.length - 1];
    }

    // Check whether the queue is empty
    isEmpty() {
        return this.items.length === 0;
    }

    // Return the number of items
    size() {
        return this.items.length;
    }

    // Remove all items
    clear() {
        this.items = [];
    }
}
