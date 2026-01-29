export const dfsPostOrder = (node, arr = []) => {

    if(node.left) dfsPostOrder(node.left, arr);
    if(node.right) dfsPostOrder(node.right, arr);
    if(node.value) arr.push(node.value);

    return arr;
}