
export class Stack {
    constructor() {
        this.items = [];
    }

    // Add an item to the top
    push(value) {
        this.items.push(value);
    }

    // Remove and return the top item
    pop() {
        return this.items.pop();
    }

    // View the top item
    peek() {
        return this.items[this.items.length - 1];
    }

    // Check whether the stack is empty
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
