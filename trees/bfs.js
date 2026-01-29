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


const bfs = (root) => {
    if (root === null)
        return [];
    let queue = [];
    let result = [];

    queue.push(root);

    let levelCounter = 0;

    while (queue.length > 0) {
        let level = queue.length;
        result.push([]);

        for (let i = 0; i < level; i++) {

            let node = queue.shift();

            result[levelCounter].push(node.value);

            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        levelCounter++;
    }
    return result;
}

let bfsTraversal = bfs(root);

console.log(bfsTraversal);
