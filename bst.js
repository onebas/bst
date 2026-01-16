import { mergeSort } from "./sort.js";
import { Node } from "./node.js";

class Tree{

    constructor(){
        this.root = null;   
    }

    buildTree(array){
        let sortedUniqueArr = mergeSort(this.removeDuplicates(array));
        this.root = this.#treeBuild(sortedUniqueArr, 0, sortedUniqueArr.length-1);
        return this.root;

    }

    removeDuplicates(array){
        let newSet = new Set(array);
        return [...newSet];
    }

    #treeBuild(array, start, end){
        
        if(start > end) return null;
        let middle = Math.floor(start+(end-start)/2);
        let root = new Node(array[middle]);
        root.left = this.#treeBuild(array, start, middle-1);
        root.right = this.#treeBuild(array, middle+1, end);

        return root;
    }

    prettyPrint(node=this.root, prefix = '', isLeft = true){
        if (node == null) {
            return;
        }
        if (node.right != null) {
            this.prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
        }
        console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
        if (node.left != null) {
            this.prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
        }
    };

    insert(value, root=this.root){
        if(root==null) {
            root = new Node(value);
        }
        else if(value<root.value) {
            root.left = this.insert(value, root.left);
        }
        else{ 
            root.right = this.insert(value, root.right);
        }
        return root;
    }

    deleteItem(value, root=this.root){
        if(root==null) return null;

        if(root.value > value){
			root.left = this.deleteItem(value, root.left);
		}
		else if(root.value < value){
			root.right = this.deleteItem(value, root.right);
		}
		else{
			if(root.left == null){
				return root.right;
			}
			if(root.right == null){
				return root.left;
			}

			let inorderSuccessor = (function(root){
				let successor = root.right;
				while(successor != null && successor.left != null){
				successor = successor.left;
				}
				return successor;
			})(root);


			root.value = inorderSuccessor.value;
			root.right = this.deleteItem(inorderSuccessor.value, root.right);
		}
		return root;
    }

	find(value, root=this.root){
		if(root==null) return null;
		if(root.value == value) return root;
		if(root.value>value) return this.find(value, root.left);
		if(root.value<value) return this.find(value, root.right);
	}

	levelOrderForEach(callback){
		if(typeof callback !== "function") throw TypeError("Provided call back is not a function");
		if(this.root==null) throw Error("Tree is empty");
		let queue = [];
		queue.push(this.root);

		while(queue.length!=0){
			let value = queue.shift();
			callback(value.value);
			if(value.left) queue.push(value.left);
			if(value.right) queue.push(value.right);
		}
	}

	preOrderForEach(callback, root=this.root){
		if(typeof callback !== "function") throw TypeError("Provided call back is not a function");
		if(root==null) return;
		
		callback(root);
		this.preOrderForEach(callback, root.left);
		this.preOrderForEach(callback, root.right);

	}

	inOrderForEach(callback, root=this.root){
		if(typeof callback !== "function") throw TypeError("Provided call back is not a function");
		if(root == null) return;

		this.inOrderForEach(callback, root.left);
		callback(root);
		this.inOrderForEach(callback, root.right);
	}

	postOrderForEach(callback, root=this.root){
		if(typeof callback !== "function") throw TypeError("Provided call back is not a function");
		if(root==null) return;

		this.postOrderForEach(callback, root.left);
		this.postOrderForEach(callback, root.right);
		callback(root);

	}

	getDepth(value, root=this.root){

		if(root == null) return null;
		let depthLevel = -1;

		let queue = [];
		let level = 0;

		queue.push(this.root);
		
		while(queue.length!=0){

			let size = queue.length;

			for(let i=0; i< size; i++){
				let node = queue.shift();
				console.log();
				if(node.value == value){
					depthLevel = level;
					while(queue.length>0){
						queue.shift();
					}
				}

				if(node.left){
					queue.push(node.left);
				}
				if(node.right){
					queue.push(node.right);
				}
				if(node.value == value){
					break;
				}

			}
			level++;

		}

		return depthLevel;

	}
	
	#height(root, value, height){
		if(root==null) return -1;
		
		let leftHeight = this.#height(root.left, value, height);
		let rightHeight = this.#height(root.right, value, height);

		let ans = Math.max(leftHeight, rightHeight) + 1;

		if(root.value == value){
			height[0] = ans;
		}

		return ans;
	}

	getHeight(value){
		let height = [-1];
		this.#height(this.root, value, height);
		return height[0];

	}

	isBalanced(root=this.root){
		let queue = [];
		queue.push(root.left);
		queue.push(root.right);

		while(queue.length!=0){
			let left = queue.shift();
			let right = queue.shift();
			if(left != null) queue.push(...[left.left, left.right]);
			if(right != null) queue.push(...[right.left, right.right]);

			let height = Math.abs(this.#getHeigth(left)-this.#getHeigth(right));
			if(height>1){
				return false;
			}
		}

		return true;
	}

	#getHeigth(node){
		if(node==null) return 0;
		return this.getHeight(node.value);
	}

	rebalance(){
		let nodes = [];
		let queue = [];
		queue.push(this.root);

		while(queue.length!=0){
			let value = queue.shift();
			nodes.push(value.value);
			if(value.left) queue.push(value.left);
			if(value.right) queue.push(value.right);
		}

		this.buildTree(nodes);
	}

}

const BST = new Tree();
BST.buildTree([12, 37, 21, 45, 21, 87, 23, 41, 13, 22, 99, 33, 36, 69]);
BST.prettyPrint();
console.log(BST.isBalanced());


BST.insert(110);
BST.insert(121);
BST.insert(131);
BST.insert(142);
BST.insert(132);
BST.insert(173);
console.log(BST.isBalanced());
BST.prettyPrint();

BST.rebalance();
console.log(BST.isBalanced());
BST.prettyPrint();
