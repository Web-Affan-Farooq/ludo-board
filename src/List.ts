class Node {

    data: any;
    next: this | null;

    constructor(data: any) {
        this.data = data;
        this.next = null
    }
}

export class LinkedList {
    head: Node | null;
    tail: Node | null;

    constructor() {
        this.head = null;
        this.tail = null;
    }

    pushBack(data: any) {

        const newNode = new Node(data);

        if (!this.head && !this.tail) {
            this.head = newNode;
            this.tail = newNode;
        }
    }
}