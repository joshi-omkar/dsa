export const dfsInOrder = (node, arr = []) => {

    if(node.left) dfsInOrder(node.left, arr);
    if(node.value) arr.push(node.value);
    if(node.right) dfsInOrder(node.right, arr);

    return arr;

}