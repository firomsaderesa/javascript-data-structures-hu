
import { Node } from './Node.js';

export class LinkedList {
    constructor() {
        this.head = null;
        this.length = 0;
    }
    //add element at the end

append(value) {
    const newNode = new Node(value);

    if (this.head === null) {
        this.head = newNode;
    } else {
        let current = this.head;

        while (current.next !== null) {
            current = current.next;
        }

        current.next = newNode;
    }

    this.length++;
}

//add element  to the first
prepend(value) {
    const newNode = new Node(value);

    newNode.next = this.head;
    this.head = newNode;

    this.length++;
}
// insert at a paition or index given
insertAt(index, value) {
    if (index < 0 || index > this.length) {
        throw new RangeError("Invalid index");
    }

    const newNode = new Node(value);

    if (index === 0) {
        newNode.next = this.head;
        this.head = newNode;
    } else {
        let current = this.head;

        for (let i = 0; i < index - 1; i++) {
            current = current.next;
        }

        newNode.next = current.next;
        current.next = newNode;
    }

    this.length++;
}
//remove value

remove(value) {
    if (this.head === null) {
        return false;
    }

    if (this.head.data === value) {
        this.head = this.head.next;
        this.length--;
        return true;
    }

    let current = this.head;

    while (current.next !== null) {
        if (current.next.data === value) {
            current.next = current.next.next;
            this.length--;
            return true;
        }

        current = current.next;
    }

    return false;
}
//remova at index

removeAt(index) {
    if (index < 0 || index >= this.length) {
        throw new RangeError("Invalid index");
    }

    if (index === 0) {
        this.head = this.head.next;
    } else {
        let current = this.head;

        for (let i = 0; i < index - 1; i++) {
            current = current.next;
        }

        current.next = current.next.next;
    }

   
    this.length--;
}
//search

find(value) {
    let current = this.head;

    while (current !== null) {
        if (current.data === value) {
            return current;
        }

        current = current.next;
    }

    return null;
}
//get index

get(index) {
    if (index < 0 || index >= this.length) {
        throw new RangeError("Invalid index");
    }

    let current = this.head;

    for (let i = 0; i < index; i++) {
        current = current.next;
    }

    return current;
}
//size  of node
size() {
    return this.length;
}

isEmpty() {
    return this.length === 0;
}
clear() {
    this.head = null;
    this.length = 0;
}

toArray() {
    const result = [];
    let current = this.head;

    while (current !== null) {
        result.push(current.data);
        current = current.next;
    }

    return result;
}

}
