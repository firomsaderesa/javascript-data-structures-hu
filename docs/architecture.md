# Project Architecture

## 1. Overview

This project is a JavaScript library that implements three fundamental data structures:

- Stack
- Queue
- Singly Linked List

The project uses JavaScript ES modules and separates each data structure into its own file.

## 2. Project Structure

```text
javascript-data-structures-hu/
│
├── src/
│   ├── stack/
│   │   └── Stack.js
│   │
│   ├── queue/
│   │   └── Queue.js
│   │
│   ├── linked-list/
│   │   ├── Node.js
│   │   └── LinkedList.js
│   │
│   └── index.js
│
├── examples/
│   └── usage.js
│
├── docs/
│   └── architecture.md
│
├── README.md
├── LICENSE
├── package.json
└── .gitignore
```

## 3. Main Components

### Stack

The Stack class stores elements using an array.

It follows the LIFO (Last In, First Out) principle. The last element added is the first element removed.

### Queue

The Queue class stores elements using an array.

It follows the FIFO (First In, First Out) principle. The first element added is the first element removed.

### Linked List

The LinkedList class implements a singly linked list.

It uses Node objects. Each node stores:
- `data`: the value stored in the node.
- `next`: a reference to the next node.

The linked list maintains a `head` reference and a `length` property.

## 4. Entry Point

The `src/index.js` file exports all three classes.

Users can import the data structures from one central file instead of importing each class separately.

## 5. Examples

The `examples/usage.js` file demonstrates how to create and use Stack, Queue and LinkedList objects.

## 6. Package Configuration

The `package.json` file defines:
- Package name and version.
- Entry point and exports.
- Included package files.
- npm scripts.
- Package description and keywords.

## 7. Development Technology

- JavaScript
- Node.js
- npm
- Git and GitHub