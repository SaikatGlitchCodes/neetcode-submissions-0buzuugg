/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {boolean}
     */
    isBalanced(r){
/*****/if(r == null) return true;////==========---------
//////
        let left = this.height(r.left);
        let right = this.height(r.right);

        if(Math.abs(left - right) > 1) return false;
        return this.isBalanced(r.left) && this.isBalanced(r.right);
    }

    height(root){
        if(root == null) return 0;
        return 1 + Math.max(this.height(root.left), this.height(root.right));
    }
}
