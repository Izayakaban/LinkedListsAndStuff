class Node {
	  constructor(value, next = null) {
		this.value = value;
		this.next = next;
	}
}



class LinkedList {
	constructor() {
		this.head = null;
		this.tail = null;
	}
	traverse() {
		let current = this.head;
		while (current) {
			console.log(current.value);
			current = current.next;
		}
	}
	find(value) {
		let current = this.head;
		while (current) {
			if (current.value === value) {
				return current;
			}
			current = current.next;
		}
		return false;
	}

	append(value) {
		const newNode = new Node(value);
		if (!this.head) {
			this.head = newNode;
			this.tail = newNode;
		}
		this.tail.next = newNode;
		this.tail = newNode;

	}
}

//const browsingHistory = new LinkedList();
//browsingHistory.head = firstPage;

const train = new LinkedList();
train.append('Engine');
train.append('Freight Car 1');
train.append('Freight Car 2');