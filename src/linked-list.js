
class LinkedList {

    constructor() {
        this.headNode = undefined;
        this.tailNode = undefined;
        this.listSize = 0;
    }

    static createNode(value) {
        return {
            value: value,
            next: undefined,
        }
    }

    isEmpty() {
        return this.listSize === 0;
    }

    append(value) {
        // Create a node and append to the end
        const newNode = LinkedList.createNode(value);
        console.log(newNode);
        console.log(this.listSize);
        // List has no nodes
        if (this.isEmpty()) {
            this.headNode = newNode;
            this.tailNode = newNode;
        } else {
            this.tailNode.next = newNode;
            this.tailNode = newNode;
        }
        ++this.listSize;
    }

    prepend(value) {
        // Create a node and append to the end
        const newNode = LinkedList.createNode(value);
        // List has no nodes
        if (this.isEmpty()) {
            this.headNode = newNode;
            this.tailNode = newNode;
        } else {
            newNode.next = this.headNode;
            this.headNode = newNode;
        }
        ++this.listSize;
    }

    getHeadRef() {
        return this.headNode;
    }

    getTailRef() {
        return this.tailNode;
    }

    size() {
        return this.listSize;
    }

    head() {
        return this.headNode !== undefined ? this.headNode.value : undefined;
    }

    tail() {
        return this.tailNode !== undefined ? this.tailNode.value : undefined;
    }

    at(index) {
        let count = index;
        let headCopy = this.headNode;
        while (--count && headCopy !== undefined) {
            headCopy = headCopy.next;
        }
        return headCopy !== undefined ? headCopy.value : -1;
    }

    pop() {
        if (this.headNode !== undefined) {
            const value = this.headNode.value;
            this.headNode = this.headNode.next;
            --this.listSize;
        }
        return undefined;
    }

    contains(value) {
        // Check if element is present
        let headCopy = this.headNode;
        while (headCopy !== undefined && headCopy.value != value) {
            headCopy = headCopy.next;
        }
        return headCopy !== undefined ? true : false;
    }

    findIndex(value) {
        let headCopy = this.head;
        let idx = 0;
        while (headCopy !== undifined && headCopy.value != value) {
            headCopy = headCopy.next;
            ++idx;
        }
        return headCopy !== undefined ? idx : -1;
    }

    toString() {
        // Return a string format of the list
        let headCopy = this.headNode;
        if (headCopy !== undefined) {
            let result = `( ${headCopy.value} )`;
            while (headCopy.next !== undefined) {
                result += ` -> ( ${headCopy.next.value} )`;
                headCopy = headCopy.next;
            }
            return result;
        }
        return "";
    }

    insertAt(index, ...values) {
        checkForInvalidIdx(index);
        const link = new LinkedList();
        for (const num of values) {
            link.append(num);
        }
        // Edge case for insertion at the begining
        if (index == 0) {
            link.getTailRef().next = this.headNode;
            this.headNode = link.getHeadRef();
            return;
        }
        let headCopy = this.headNode;
        while (--index && (headCopy = headCopy.next));
        link.getTailRef().next = headCopy.next;
        headCopy.next = link.getHeadRef();
    }

    removeAt(index) {
        // Remove element
        checkForInvalidIdx(index);
        if (index === 0) {
            this.headNode = this.headNode.next;
            return;
        }
        let headCopy = this.headNode;
        while (--index && (headCopy = headCopy.next));
        headCopy.next = headCopy.next.next;
    }

    checkForInvalidIdx(idx) {
        try {
            if (index > this.size() || index < 0) {
                throw new RangeError("Provided index exceeds the list size");
            }
        } catch (error) {
            console.log("Caught error: " + error.message);
            return
        }
    }
}