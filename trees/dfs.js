import { dfsInOrder } from "./inorder.js";
import { dfsPostOrder } from "./postorder.js";
import { dfsPreOrder } from "./preorder.js";
import TreeNode from "./representation.js";

let root = new TreeNode(1);
root.left = new TreeNode(2);
root.right = new TreeNode(3);
root.left.right = new TreeNode(4);
root.right.right = new TreeNode(5);
root.left.left = new TreeNode(6);
root.right.left = new TreeNode(7);
root.left.left.left = new TreeNode(8);
root.right.right.left = new TreeNode(9);
root.left.left.right = new TreeNode(10);
root.right.right.right = new TreeNode(11);

console.log(root);

let inorder = dfsInOrder(root);
let preorder = dfsPreOrder(root);
let postorder = dfsPostOrder(root);

console.log(preorder)
console.log(inorder)
console.log(postorder)

