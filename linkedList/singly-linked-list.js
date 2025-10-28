class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
    }

    //Insert at the beginning
    insertAtBeginning(data) {
        const newNode = new Node(data);
        if(!this.head) {
            //empty list
            this.head= newNode;
        }
        else {
            //not empty list
            newNode.next = this.head;
            this.head = newNode;
        }
    }

    //Insert at end
    insertAtEnd(data) {
        const newNode = new Node(data);
        if(!this.head) {
            this.head = newNode;
        }
        else {
            let temp = this.head;
            while(temp.next != null) {
                temp = temp.next;
            }
            temp.next = newNode;
        }
    }

    //insert at specific position (0 based)
    insertAtPosition(data, position) {
        const newNode = new Node(data);
        if(position < 0) return;
        if(position === 0 ) {
            // newNode.next = this.head;
            // this.head = newNode;
            this.insertAtBeginning(data);
            return;
        }
        else {
            //position > 0 and list is not empty
            let index = 0;
            let temp = this.head;
            while(temp.next && index < position-2) {
                temp = temp.next;
                index++;
            }
            if(!temp) return
                newNode.next = temp.next;
                temp.next = newNode;
        } 
    }

    //delete Start Node
    deleteStartNode() {
        if(!this.head) return;
        this.head = this.head.next;
    }

    //Delete End Node
    deleteEndNode() {
        if(!this.head) return; //empty list
        if(!this.head.next) {
            //single node in list
            this.head = null; 
            return;
        }
        let temp = this.head;
        while(temp.next && temp.next.next != null) {
            temp = temp.next;
        }
        temp.next = null;
    }

    //delete from specific position (0 based index)
    deleteFromPosition(position) {
        if(!this.head || position < 0) return;
        if(position === 0) 
            {this.deleteStartNode();
                return;
            }

        let temp = this.head;
        let index = 0;
        while (temp.next && index < position - 2) {
            temp = temp.next;
            index++;
        }
        if(temp && temp.next) {
            temp.next = temp.next.next;
        }
    }
    
    //display Linked List
    displayLinkedList() {
        let list = "";
        let temp = this.head;
        while(temp !=null) {
            list += temp.data + (temp.next ? "->":"");
            temp = temp.next;
        }
        console.log("linked list", list)
    }

}

const list = new LinkedList();
list.insertAtBeginning(1);
list.insertAtEnd(2);
list.insertAtEnd(3);
list.insertAtEnd(5);
list.insertAtEnd(100);
list.insertAtPosition(20,3);
list.deleteStartNode();
list.deleteEndNode();
// list.deleteFromPosition(3);
list.displayLinkedList();