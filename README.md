# JavaScript Data Structures HU

A reusable JavaScript library implementing three fundamental data structures:

- Stack (LIFO)
- Queue (FIFO)
- Singly Linked List

## Features

### Stack
- `push(value)` – Add an element.
- `pop()` – Remove and return the top element.
- `peek()` – View the top element.
- `isEmpty()` – Check whether the stack is empty.
- `size()` – Get the number of elements.
- `clear()` – Remove all elements.

### Queue
- `enqueue(value)` – Add an element to the back.
- `dequeue()` – Remove and return the front element.
- `front()` – View the first element.
- `rear()` – View the last element.
- `isEmpty()` – Check whether the queue is empty.
- `size()` – Get the number of elements.
- `clear()` – Remove all elements.

### Linked List
- `append(value)`
- `prepend(value)`
- `insertAt(index, value)`
- `remove(value)`
- `removeAt(index)`
- `find(value)`
- `get(index)`
- `size()`
- `isEmpty()`
- `clear()`
- `toArray()`

## Usage

Import the classes:

```javascript
import {
    Stack,
    Queue,
    LinkedList
} from './src/index.js';
```

### Stack example

```javascript
const stack = new Stack();

stack.push(10);
stack.push(20);

console.log(stack.peek()); // 20
console.log(stack.pop());  // 20
```

### Queue example

```javascript
const queue = new Queue();

queue.enqueue(10);
queue.enqueue(20);

console.log(queue.front());  // 10
console.log(queue.dequeue()); // 10
```

### Linked List example

```javascript
const list = new LinkedList();

list.append(10);
list.append(20);
list.prepend(5);

console.log(list.toArray()); // [5, 10, 20]
```

## Running the examples

Run the following command:

```bash
npm run example
```

## License

This project is licensed under the MIT License.