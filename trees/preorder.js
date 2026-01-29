export const dfsPreOrder = (node, arr = []) => {

    if(node.value) {
        arr.push(node.value);
    }

    if(node.left) dfsPreOrder(node.left, arr);
    if(node.right) dfsPreOrder(node.right, arr);

    return arr;
}