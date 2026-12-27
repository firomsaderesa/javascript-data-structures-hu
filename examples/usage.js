import {
    Stack,
    Queue,
    LinkedList
} from '../src/index.js';
const stack = new Stack();

// Add elements
stack.push(10);
stack.push(20);
stack.push(30);

console.log("Stack size:", stack.size());
console.log("Top element:", stack.peek());

// Remove the top element
console.log("Removed:", stack.pop());

console.log("New top:", stack.peek());
console.log("Stack size:", stack.size());
console.log("Is empty:", stack.isEmpty());
// Clear all elements
stack.clear();

console.log("After clear:");
console.log("Stack size:", stack.size());
console.log("Is empty:", stack.isEmpty());

//queue implem


const queue = new Queue();

// Add elements
queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);

console.log("Queue size:", queue.size());
console.log("Front element:", queue.front());
console.log("Rear element:", queue.rear());

// Remove the front element
console.log("Removed:", queue.dequeue());

console.log("New front:", queue.front());
console.log("Queue size:", queue.size());
console.log("Is empty:", queue.isEmpty());

// Clear the queue
queue.clear();

console.log("After clear:");
console.log("Queue size:", queue.size());
console.log("Is empty:", queue.isEmpty());

//linnked  list

console.log("\n===== LINKED LIST TEST =====");

const list = new LinkedList();

// Add elements
list.append(10);
list.append(20);
list.append(30);

console.log("Initial list:", list.toArray());

// Add at beginning
list.prepend(5);
console.log("After prepend:", list.toArray());

// Insert at index
list.insertAt(2, 15);
console.log("After insertAt:", list.toArray());

// Find value
console.log("Find 20:", list.find(20));

// Get element by index
console.log("Get index 2:", list.get(2));

// Remove by value
list.remove(15);
console.log("After remove:", list.toArray());

// Remove by index
list.removeAt(0);
console.log("After removeAt:", list.toArray());

// Size and empty check
console.log("List size:", list.size());
console.log("Is empty:", list.isEmpty());

// Clear list
list.clear();
console.log("After clear:", list.toArray());
console.log("Is empty:", list.isEmpty());
